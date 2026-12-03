/**
 * Read-only in-browser SQLite WASM Runner
 * Loads LuxOptics.sqlite completely client-side with sub-millisecond query execution.
 */
import { LUXOPTICS_SCHEMA } from '../data/luxoptics-schema.js';

const TABLE_NAMES = Object.keys(LUXOPTICS_SCHEMA);
const MUTATION_PATTERN = /\b(INSERT|UPDATE|DELETE|DROP|ALTER|CREATE|REPLACE|TRUNCATE|ATTACH|DETACH|VACUUM)\b/i;

export class SqliteRunner {
  constructor() {
    this.db = null;
    this.ready = false;
    this.dbSizeKb = 424;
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
    this.db = new SQL.Database(new Uint8Array(buffer));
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

  execute(sql) {
    if (!this.ready || !this.db) {
      return { ok: false, error: 'Database engine is still initializing.' };
    }

    const cleaned = this.stripComments(sql);
    if (!cleaned) {
      return { ok: false, error: 'Enter a SELECT query to run.' };
    }

    if (MUTATION_PATTERN.test(cleaned)) {
      return {
        ok: false,
        error: 'Sandbox is read-only — write statements (INSERT, UPDATE, DELETE, DROP, ALTER) are disabled.'
      };
    }

    const start = performance.now();
    try {
      const results = this.db.exec(sql);
      const elapsedMs = performance.now() - start;

      if (!results || results.length === 0) {
        return {
          ok: true,
          columns: [],
          rows: [],
          rowCount: 0,
          elapsedMs,
          tables: this.extractTables(sql)
        };
      }

      const lastResult = results[results.length - 1];
      return {
        ok: true,
        columns: lastResult.columns,
        rows: lastResult.values,
        rowCount: lastResult.values.length,
        elapsedMs,
        tables: this.extractTables(sql)
      };
    } catch (err) {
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
