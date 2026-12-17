/**
 * Writable, in-browser SQLite WASM workbench.
 * Every visitor gets an isolated in-memory copy of the seed database. Changes last for
 * the current page session; export a database backup to keep them, or reset to restore seed data.
 */
import { LUXOPTICS_SCHEMA } from '../data/luxoptics-schema.js';

const TABLE_NAMES = Object.keys(LUXOPTICS_SCHEMA);
const BLOCKED_PATTERN = /\\b(ATTACH|DETACH|VACUUM|BEGIN|COMMIT|ROLLBACK|SAVEPOINT|RELEASE|PRAGMA|LOAD_EXTENSION)\\b/i;

export class SqliteRunner {
  constructor() {
    this.db = null;
    this.ready = false;
    this.dbSizeKb = 424;
    this.seedBytes = null;
  }

  async init(dbPath = './assets/data/LuxOptics.sqlite') {
    if (this.ready && this.db) return this;
    if (typeof window.initSqlJs !== 'function') {
      throw new Error('sql.js runtime failed to load.');
    }

    const SQL = await window.initSqlJs({
      locateFile: (file) => `./vendor/${file}`
    });

    const response = await fetch(dbPath);
    if (!response.ok) {
      throw new Error(`Could not fetch database (${response.status})`);
    }
    const buffer = await response.arrayBuffer();
    this.dbSizeKb = Math.round(buffer.byteLength / 1024);
    this.seedBytes = new Uint8Array(buffer);
    this.SQL = SQL;
    this.db = new SQL.Database(new Uint8Array(this.seedBytes));
    this.ready = true;
    return this;
  }

  stripComments(sql) {
    return sql
      .replace(/--[^\n]*/g, '')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .trim();
  }

  extractTables(sql) {
    const cleaned = this.stripComments(sql).toLowerCase();
    const found = new Set();
    for (const table of TABLE_NAMES) {
      const re = new RegExp(`\\b${table}\\b`, 'i');
      if (re.test(cleaned)) found.add(table);
    }
    return Array.from(found);
  }

  reset() {
    if (!this.SQL || !this.seedBytes) throw new Error('Seed database is not available yet.');
    if (this.db) this.db.close();
    this.db = new this.SQL.Database(new Uint8Array(this.seedBytes));
    this.ready = true;
    return true;
  }

  exportDatabase() {
    if (!this.ready || !this.db) throw new Error('Database engine is not ready.');
    return this.db.export();
  }

  execute(sql) {
    if (!this.ready || !this.db) {
      return { ok: false, error: 'Database engine is still initializing.' };
    }

    const cleaned = this.stripComments(sql);
    if (!cleaned) {
      return { ok: false, error: 'Enter a SQL statement to run.' };
    }

    // SQL.js runs entirely in this visitor's browser. Permit normal DDL/DML, but
    // reserve transaction control and connection/engine pragmas for the runner.
    // Remove comments and quoted literals before checking blocked command keywords.
    const policySql = cleaned
      .replace(/'(?:''|[^'])*'/g, "''")
      .replace(/"(?:""|[^"])*"/g, '""')
      .replace(/`(?:``|[^`])*`/g, '``')
      .replace(/\[[^\]]*\]/g, '[]');
    if (BLOCKED_PATTERN.test(policySql)) {
      return {
        ok: false,
        error: 'This workbench reserves transaction control and connection-level commands (ATTACH, DETACH, VACUUM, BEGIN/COMMIT/ROLLBACK, SAVEPOINT, PRAGMA, and extension loading). INSERT, UPDATE, DELETE, CREATE, ALTER, and DROP are available in your isolated browser database.'
      };
    }

    const start = performance.now();
    try {
      this.db.exec('SAVEPOINT __workbench_run;');
      const beforeRows = this.db.exec('SELECT total_changes() AS n')[0].values[0][0];
      const results = this.db.exec(sql);
      const afterRows = this.db.exec('SELECT total_changes() AS n')[0].values[0][0];
      this.db.exec('RELEASE __workbench_run;');
      const elapsedMs = performance.now() - start;
      const lastResult = results && results.length ? results[results.length - 1] : null;
      return {
        ok: true,
        columns: lastResult ? lastResult.columns : [],
        rows: lastResult ? lastResult.values : [],
        rowCount: lastResult ? lastResult.values.length : 0,
        changedRows: Math.max(0, afterRows - beforeRows),
        elapsedMs,
        tables: this.extractTables(sql),
        statementType: /^\\s*(SELECT|WITH)\\b/i.test(cleaned) ? 'read' : 'write'
      };
    } catch (err) {
      try {
        this.db.exec('ROLLBACK TO __workbench_run;');
        this.db.exec('RELEASE __workbench_run;');
      } catch { /* savepoint may not exist if opening it failed */ }
      return {
        ok: false,
        error: err?.message || String(err),
        tables: this.extractTables(sql)
      };
    }
  }

  previewTable(tableName, limit = 5) {
    if (!TABLE_NAMES.includes(tableName)) {
      return { ok: false, error: 'Unknown table.' };
    }
    return this.execute(`SELECT * FROM ${tableName} LIMIT ${Number(limit)};`);
  }
}

export function exportRowsToCsv(columns, rows, filename = 'luxoptics-query-result.csv') {
  if (!columns || !columns.length) return;
  const escapeCell = (val) => {
    if (val === null || val === undefined) return '';
    const str = String(val);
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const lines = [
    columns.map(escapeCell).join(','),
    ...rows.map((row) => row.map(escapeCell).join(','))
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
