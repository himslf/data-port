/**
 * Interactive LuxOptics Schema Constellation
 * - Renders a calm, architectural SVG node map of all 11 tables and FK relationships.
 * - Highlights tables touched by the active SQL query.
 * - Clicking any node opens an inline Table Inspector with live columns & 5-row preview.
 */
import { LUXOPTICS_SCHEMA, LUXOPTICS_RELATIONS } from '../data/luxoptics-schema.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

export class SchemaConstellation {
  constructor({ svgEl, inspectorEl, runner, onLoadTableQuery }) {
    this.svgEl = svgEl;
    this.inspectorEl = inspectorEl;
    this.runner = runner;
    this.onLoadTableQuery = onLoadTableQuery;
    this.selectedTable = 'stores';
    this.activeTables = new Set(['stores']);
    this.nodeMap = new Map();
    this.edgeList = [];
  }

  render() {
    if (!this.svgEl) return;
    this.svgEl.innerHTML = '';
    this.nodeMap.clear();
    this.edgeList = [];

    const edgeGroup = document.createElementNS(SVG_NS, 'g');
    edgeGroup.setAttribute('class', 'schema-edges');

    for (const rel of LUXOPTICS_RELATIONS) {
      const a = LUXOPTICS_SCHEMA[rel.from];
      const b = LUXOPTICS_SCHEMA[rel.to];
      if (!a || !b) continue;

      const midX = (a.x + b.x) / 2;
      const midY = (a.y + b.y) / 2 - 14;
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('d', `M ${a.x} ${a.y} Q ${midX} ${midY} ${b.x} ${b.y}`);
      path.setAttribute('class', 'schema-edge');
      path.dataset.from = rel.from;
      path.dataset.to = rel.to;
      edgeGroup.appendChild(path);
      this.edgeList.push({ el: path, from: rel.from, to: rel.to });
    }

    this.svgEl.appendChild(edgeGroup);

    const nodeGroup = document.createElementNS(SVG_NS, 'g');
    nodeGroup.setAttribute('class', 'schema-nodes');

    for (const table of Object.values(LUXOPTICS_SCHEMA)) {
      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', 'schema-node');
      g.setAttribute('transform', `translate(${table.x}, ${table.y})`);
      g.setAttribute('role', 'button');
      g.setAttribute('tabindex', '0');
      g.setAttribute('aria-label', `Inspect ${table.name} table (${table.rows} rows)`);
      g.dataset.table = table.name;
      g.dataset.cursor = `TBL // ${table.name.toUpperCase()} · ${table.rows}R`;

      const rowLabel = table.rows === 1 ? '1 row' : `${table.rows.toLocaleString()} rows`;
      const metaLabel = `${rowLabel} · ${table.columns.length} cols`;
      const width = Math.max(138, Math.ceil(table.name.length * 8.2 + 38), Math.ceil(metaLabel.length * 6.3 + 34));
      const height = 44;

      const rect = document.createElementNS(SVG_NS, 'rect');
      rect.setAttribute('x', String(-width / 2));
      rect.setAttribute('y', String(-height / 2));
      rect.setAttribute('width', String(width));
      rect.setAttribute('height', String(height));
      rect.setAttribute('rx', '8');
      rect.setAttribute('class', 'schema-node-box');

      const dot = document.createElementNS(SVG_NS, 'circle');
      dot.setAttribute('cx', String(-width / 2 + 12));
      dot.setAttribute('cy', '-5');
      dot.setAttribute('r', '3');
      dot.setAttribute('class', 'schema-node-dot');

      const nameText = document.createElementNS(SVG_NS, 'text');
      nameText.setAttribute('x', String(-width / 2 + 22));
      nameText.setAttribute('y', '-1');
      nameText.setAttribute('class', 'schema-node-title');
      nameText.textContent = table.name;

      const metaText = document.createElementNS(SVG_NS, 'text');
      metaText.setAttribute('x', String(-width / 2 + 22));
      metaText.setAttribute('y', '13');
      metaText.setAttribute('class', 'schema-node-meta');
      metaText.textContent = metaLabel;

      g.appendChild(rect);
      g.appendChild(dot);
      g.appendChild(nameText);
      g.appendChild(metaText);

      const handleSelect = () => this.selectTable(table.name);
      g.addEventListener('click', handleSelect);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleSelect();
        }
      });

      nodeGroup.appendChild(g);
      this.nodeMap.set(table.name, g);
    }

    this.svgEl.appendChild(nodeGroup);
    this.syncVisualState();
    this.renderInspector();
  }

  setActiveTables(tables = []) {
    this.activeTables = new Set(tables);
    if (tables.length > 0 && !this.activeTables.has(this.selectedTable)) {
      this.selectedTable = tables[0];
      this.renderInspector();
    }
    this.syncVisualState();
  }

  selectTable(tableName) {
    if (!LUXOPTICS_SCHEMA[tableName]) return;
    this.selectedTable = tableName;
    this.syncVisualState();
    this.renderInspector();
  }

  syncVisualState() {
    for (const [name, g] of this.nodeMap.entries()) {
      g.classList.toggle('is-query-active', this.activeTables.has(name));
      g.classList.toggle('is-selected', this.selectedTable === name);
    }

    for (const edge of this.edgeList) {
      const touchesActive =
        this.activeTables.has(edge.from) ||
        this.activeTables.has(edge.to) ||
        this.selectedTable === edge.from ||
        this.selectedTable === edge.to;
      edge.el.classList.toggle('is-highlighted', touchesActive);
    }
  }

  renderInspector() {
    if (!this.inspectorEl) return;
    const table = LUXOPTICS_SCHEMA[this.selectedTable];
    if (!table) return;

    const colPills = table.columns
      .map((col) => {
        const keyBadge = col.key ? `<span class="col-key">${col.key}</span>` : '';
        return `
          <div class="inspector-col">
            <span class="col-name">${col.name}</span>
            <span class="col-right">${keyBadge}<span class="col-type">${col.type}</span></span>
          </div>`;
      })
      .join('');

    let previewHtml = '<div class="inspector-preview-empty">Loading live sample…</div>';
    if (this.runner && this.runner.ready) {
      const sample = this.runner.previewTable(table.name, 4);
      if (sample.ok && sample.columns.length) {
        const displayCols = sample.columns.slice(0, 4);
        const head = displayCols.map((c) => `<th>${c}</th>`).join('');
        const body = sample.rows
          .map(
            (r) =>
              `<tr>${displayCols
                .map((_, i) => `<td>${r[i] === null ? '<span class="null-pill">NULL</span>' : String(r[i])}</td>`)
                .join('')}</tr>`
          )
          .join('');
        previewHtml = `
          <div class="inspector-sample-wrap" data-cursor-native>
            <table class="mini-sample-table">
              <thead><tr>${head}</tr></thead>
              <tbody>${body}</tbody>
            </table>
          </div>`;
      }
    }

    this.inspectorEl.innerHTML = `
      <div class="inspector-head">
        <div>
          <div class="inspector-kicker">${table.group} · ${table.rows.toLocaleString()} rows</div>
          <h4 class="inspector-title">${table.name}</h4>
        </div>
        <button type="button" class="btn-subtle" id="btn-query-inspected" data-cursor="LOAD QUERY">
          Query Table →
        </button>
      </div>
      <p class="inspector-desc">${table.summary}</p>
      <div class="inspector-cols">${colPills}</div>
      <div class="inspector-sample-block">
        <div class="inspector-sublabel">Live Sample (first 4 cols × 4 rows)</div>
        ${previewHtml}
      </div>
    `;

    const btn = this.inspectorEl.querySelector('#btn-query-inspected');
    if (btn && this.onLoadTableQuery) {
      btn.addEventListener('click', () => this.onLoadTableQuery(table.name));
    }
  }
}
