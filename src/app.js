/**
 * data.himslf.com — Main Application Controller
 */
import { PORTFOLIO_TRACKS } from './data/modules.js?v=20261220-4';
import { EXCEL_CURRICULUM } from './data/excel-curriculum.js?v=20261220-4';
import { SERVICENOW_CURRICULUM } from './data/servicenow-curriculum.js?v=20261220-4';
import { renderServiceNowStudio } from './components/servicenow-studio.js?v=20261220-4';
import { SQL_STAGES, LUXOPTICS_QUERIES } from './data/luxoptics-queries.js';
import { SqliteRunner, exportRowsToCsv } from './engine/sqlite-runner.js';
import { highlightSql } from './components/sql-highlight.js';
import { initOpticalCursor } from './components/cursor.js';
import { SchemaConstellation } from './components/schema-constellation.js';

const THEME_STORAGE_KEY = 'data-himslf-theme';
const CURRENCY_COLS = new Set([
  'list_price',
  'unit_cost',
  'recorded_total',
  'discount_amount',
  'tax_amount',
  'refund_amount',
  'amount_billed',
  'annual_sales_target',
  'base_salary',
  'unit_price',
  'line_discount',
  'line_total'
]);

const runner = new SqliteRunner();
let schemaGraph = null;

const state = {
  activeTrack: 'servicenow',
  activeStage: 'foundations',
  activeQueryId: LUXOPTICS_QUERIES[0].id,
  paramValues: {},
  lastResult: null,
  sortColIndex: null,
  sortDir: 'asc',
  rowFilter: ''
};

// DOM References
const dom = {
  trackNav: document.getElementById('track-nav'),
  trackSqlView: document.getElementById('track-sql-view'),
  trackRoadmapView: document.getElementById('track-roadmap-view'),
  roadmapPanel: document.getElementById('roadmap-panel'),
  btnResetSeed: document.getElementById('btn-reset-seed'),
  btnExportDatabase: document.getElementById('btn-export-database'),
  engineStatus: document.getElementById('engine-status'),
  statDbSize: document.getElementById('stat-db-size'),
  stageBar: document.getElementById('stage-bar'),
  railStageTitle: document.getElementById('rail-stage-title'),
  railQueryCount: document.getElementById('rail-query-count'),
  queryList: document.getElementById('query-list'),
  briefCode: document.getElementById('active-query-code'),
  briefTitle: document.getElementById('active-query-title'),
  briefQuestion: document.getElementById('active-query-question'),
  briefNote: document.getElementById('active-query-note'),
  conceptTags: document.getElementById('active-concept-tags'),
  paramBar: document.getElementById('param-bar'),
  editorCard: document.getElementById('editor-card'),
  touchedTables: document.getElementById('touched-tables'),
  lineNumbers: document.getElementById('line-numbers'),
  codeHighlight: document.getElementById('code-highlight'),
  sqlInput: document.getElementById('sql-input'),
  btnRun: document.getElementById('btn-run'),
  btnReset: document.getElementById('btn-reset'),
  btnCopy: document.getElementById('btn-copy'),
  resultsMeta: document.getElementById('results-meta'),
  resultsFilter: document.getElementById('results-filter'),
  btnExportCsv: document.getElementById('btn-export-csv'),
  resultsBody: document.getElementById('results-body'),
  schemaSvg: document.getElementById('schema-svg'),
  schemaInspector: document.getElementById('schema-inspector'),
  btnReticleToggle: document.getElementById('btn-reticle-toggle')
};

/* ==========================================================================
   THEME SWITCHER & SUBTLE BRAND SCRAMBLE
   ========================================================================== */

const THEME_META_COLORS = {
  acid: '#060609',
  ultraviolet: '#050711',
  paper: '#f6f6f2',
  ember: '#160c08',
  forest: '#071913'
};

function initThemeSwitcher() {
  const buttons = document.querySelectorAll('[data-theme-choice]');
  const validThemes = Object.keys(THEME_META_COLORS);
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  const initial = validThemes.includes(saved) ? saved : 'acid';

  const applyTheme = (theme) => {
    const resolved = validThemes.includes(theme) ? theme : 'acid';
    document.documentElement.setAttribute('data-theme', resolved);
    localStorage.setItem(THEME_STORAGE_KEY, resolved);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', THEME_META_COLORS[resolved]);
    }
    buttons.forEach((btn) => {
      const isCurrent = btn.dataset.themeChoice === resolved;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeChoice));
  });

  applyTheme(initial);
}

function initSubtleScramble() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  const GLYPHS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ/#*+';

  document.querySelectorAll('[data-scramble]').forEach((el) => {
    el.addEventListener('pointerenter', () => {
      const target = el.dataset.scramble || el.textContent;
      if (el._raf) cancelAnimationFrame(el._raf);
      const start = performance.now();
      const duration = 260;

      const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        if (p >= 1) {
          el.textContent = target;
          el._raf = null;
          return;
        }
        const reveal = Math.floor(p * target.length);
        let out = '';
        for (let i = 0; i < target.length; i++) {
          out += i < reveal ? target[i] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        el.textContent = out;
        el._raf = requestAnimationFrame(step);
      };
      el._raf = requestAnimationFrame(step);
    });
  });
}

/* ==========================================================================
   MODULAR TRACK NAVIGATION
   ========================================================================== */

function renderTrackNav() {
  dom.trackNav.innerHTML = PORTFOLIO_TRACKS.map((track) => {
    const active = track.id === state.activeTrack;
    const isQueued = track.status !== 'active';
    const dot = track.status === 'active' ? '<span class="track-dot"></span>' : '';
    return `
      <button
        type="button"
        class="track-tab ${active ? 'is-active' : ''} ${isQueued ? 'is-queued' : ''}"
        data-track="${track.id}"
        data-cursor="${isQueued ? `ROADMAP // ${track.label.toUpperCase()}` : `ACTIVE // ${track.label.toUpperCase()}`}"
      >
        <span class="track-idx">${track.index}</span>
        <span>${track.label}</span>
        ${dot}
      </button>`;
  }).join('');

  dom.trackNav.querySelectorAll('[data-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTrack = btn.dataset.track;
      renderTrackNav();
      renderActiveTrackView();
    });
  });
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderCurriculum(track, curriculum) {
  const stats = (curriculum.stats || []).map(([value, label]) => `
    <div class="curriculum-stat"><strong>${escapeHtml(value)}</strong><span>${escapeHtml(label)}</span></div>`).join('');
  const sections = curriculum.sections.map((section, index) => `
    <details class="curriculum-lesson" ${index === 0 ? 'open' : ''}>
      <summary>
        <span class="lesson-index">${String(index + 1).padStart(2, '0')}</span>
        <span class="lesson-heading"><strong>${escapeHtml(section.title)}</strong><small>${escapeHtml(section.level || '')}</small></span>
        <span class="lesson-weight">${escapeHtml(section.weight || '')}</span>
      </summary>
      <div class="lesson-content">
        <p>${escapeHtml(section.body)}</p>
        <ul>${(section.bullets || []).map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
        ${section.example ? `<div class="lesson-example"><span>WORKED EXAMPLE</span><pre>${escapeHtml(section.example)}</pre></div>` : ''}
        ${section.tip ? `<div class="lesson-tip"><strong>Practical note</strong><p>${escapeHtml(section.tip)}</p></div>` : ''}
      </div>
    </details>`).join('');
  const glossary = (curriculum.glossary || []).map(([term, definition]) => `
    <tr><th>${escapeHtml(term)}</th><td>${escapeHtml(definition)}</td></tr>`).join('');
  const comparisons = (curriculum.comparisons || []).map(([name, where, use]) => `
    <tr><th>${escapeHtml(name)}</th><td>${escapeHtml(where)}</td><td>${escapeHtml(use)}</td></tr>`).join('');
  const quiz = (curriculum.practice || []).map((item, index) => `
    <details class="curriculum-quiz">
      <summary><span>CHECK ${String(index + 1).padStart(2, '0')}</span>${escapeHtml(item.q)}</summary>
      <ol type="A">${item.options.map((option, optionIndex) => `<li class="${optionIndex === item.answer ? 'correct-option' : ''}">${escapeHtml(option)}</li>`).join('')}</ol>
      <div class="quiz-answer"><strong>Correct answer: ${String.fromCharCode(65 + item.answer)}</strong><p>${escapeHtml(item.why)}</p></div>
    </details>`).join('');
  const official = (curriculum.official || []).map(([label, url]) => `
    <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`).join('');
  const notice = curriculum.notice ? `<div class="curriculum-notice">${escapeHtml(curriculum.notice)}</div>` : '';

  dom.roadmapPanel.innerHTML = `
    <div class="curriculum-shell">
      <div class="curriculum-hero">
        <span class="roadmap-kicker">${escapeHtml(curriculum.eyebrow)}</span>
        <h2 class="roadmap-title">${escapeHtml(curriculum.title)}</h2>
        <p class="roadmap-desc">${escapeHtml(curriculum.intro)}</p>
        <div class="curriculum-stats">${stats}</div>
        ${notice}
      </div>
      <div class="curriculum-layout">
        <div class="curriculum-main">
          <div class="curriculum-section-head"><span>LEARNING PATH</span><small>Open each lesson to study the concepts, examples, and practical notes.</small></div>
          ${sections}
          ${comparisons ? `<section class="curriculum-reference"><div class="curriculum-section-head"><span>ADMINISTRATOR TOOL COMPARISON</span></div><div class="curriculum-table-wrap"><table class="curriculum-table"><thead><tr><th>Tool</th><th>Where / purpose</th><th>Best-fit use</th></tr></thead><tbody>${comparisons}</tbody></table></div></section>` : ''}
          <section class="curriculum-reference"><div class="curriculum-section-head"><span>KNOWLEDGE CHECK</span><small>Try to answer before opening the explanation.</small></div>${quiz}</section>
        </div>
        <aside class="curriculum-side">
          <section class="curriculum-reference"><div class="curriculum-section-head"><span>QUICK GLOSSARY</span></div><div class="curriculum-table-wrap"><table class="curriculum-table glossary-table"><tbody>${glossary}</tbody></table></div></section>
          ${official ? `<section class="curriculum-reference official-links"><div class="curriculum-section-head"><span>OFFICIAL RESOURCES</span></div>${official}</section>` : ''}
          <button type="button" class="btn-primary curriculum-back" id="btn-back-primary">← Return to 01 · ServiceNow Studio</button>
        </aside>
      </div>
    </div>`;

  dom.roadmapPanel.querySelector('#btn-back-primary')?.addEventListener('click', () => {
    state.activeTrack = 'servicenow';
    renderTrackNav();
    renderActiveTrackView();
  });
}

function renderActiveTrackView() {
  const track = PORTFOLIO_TRACKS.find((t) => t.id === state.activeTrack);
  if (!track || track.id === 'sql') {
    dom.trackSqlView.hidden = false;
    dom.trackRoadmapView.hidden = true;
    return;
  }

  dom.trackSqlView.hidden = true;
  dom.trackRoadmapView.hidden = false;

  if (track.id === 'servicenow') {
    dom.roadmapPanel.classList.add('is-curriculum');
    renderServiceNowStudio({
      container: dom.roadmapPanel,
      curriculum: SERVICENOW_CURRICULUM,
      onBackToSql: () => {
        state.activeTrack = 'sql';
        renderTrackNav();
        renderActiveTrackView();
      }
    });
    return;
  }

  const curriculum = track.id === 'excel' ? EXCEL_CURRICULUM : null;
  if (curriculum) {
    dom.roadmapPanel.classList.add('is-curriculum');
    renderCurriculum(track, curriculum);
    return;
  }

  dom.roadmapPanel.classList.remove('is-curriculum');

  const deliverables = (track.plannedDeliverables || [])
    .map((item) => `<li><span class="roadmap-bullet"></span><span>${escapeHtml(item)}</span></li>`)
    .join('');

  dom.roadmapPanel.innerHTML = `
    <span class="roadmap-kicker">MODULE ${track.index} · ROADMAP</span>
    <h2 class="roadmap-title">${escapeHtml(track.label)}</h2>
    <p class="roadmap-desc">${escapeHtml(track.description)}</p>
    ${deliverables ? `<ul class="roadmap-list">${deliverables}</ul>` : ''}
    <button type="button" class="btn-primary" id="btn-back-primary">← Return to 01 · ServiceNow Studio</button>
  `;

  dom.roadmapPanel.querySelector('#btn-back-primary')?.addEventListener('click', () => {
    state.activeTrack = 'servicenow';
    renderTrackNav();
    renderActiveTrackView();
  });
}

/* ==========================================================================
   STAGE BAR & QUERY LIBRARY
   ========================================================================== */

function getActiveQuery() {
  return LUXOPTICS_QUERIES.find((q) => q.id === state.activeQueryId) || LUXOPTICS_QUERIES[0];
}

function renderStageBar() {
  dom.stageBar.innerHTML = SQL_STAGES.map((stage) => {
    const active = stage.id === state.activeStage;
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${active}"
        class="stage-tab ${active ? 'is-active' : ''}"
        data-stage="${stage.id}"
        data-cursor="STAGE // ${stage.label.toUpperCase()}"
      >
        <div class="stage-tab-top">
          <span class="stage-code">${stage.code}</span>
          <span>${stage.label}</span>
        </div>
        <span class="stage-sub">${stage.subtitle}</span>
      </button>`;
  }).join('');

  dom.stageBar.querySelectorAll('[data-stage]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeStage = btn.dataset.stage;
      const firstInStage = LUXOPTICS_QUERIES.find((q) => q.stage === state.activeStage);
      if (firstInStage) {
        selectQuery(firstInStage.id, { run: true });
      } else {
        renderStageBar();
        renderQueryList();
      }
    });
  });
}

function renderQueryList() {
  const stageMeta = SQL_STAGES.find((s) => s.id === state.activeStage);
  const items = LUXOPTICS_QUERIES.filter((q) => q.stage === state.activeStage);

  dom.railStageTitle.textContent = `${stageMeta.code} · ${stageMeta.label}`;
  dom.railQueryCount.textContent = `${items.length} ${items.length === 1 ? 'query' : 'queries'}`;

  dom.queryList.innerHTML = items
    .map((q) => {
      const active = q.id === state.activeQueryId;
      const interactiveBadge =
        q.controls && q.controls.length > 0 ? '<span class="query-card-live">LIVE PARAMS</span>' : '';
      return `
        <button
          type="button"
          class="query-card ${active ? 'is-active' : ''}"
          data-query-id="${q.id}"
          data-cursor="LOAD // ${q.code}"
        >
          <div class="query-card-head">
            <span class="query-card-code">${q.code}</span>
            ${interactiveBadge}
          </div>
          <div class="query-card-title">${q.title}</div>
          <div class="query-card-q">${q.question}</div>
        </button>`;
    })
    .join('');

  dom.queryList.querySelectorAll('[data-query-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectQuery(btn.dataset.queryId, { run: true });
    });
  });
}

/* ==========================================================================
   QUERY SELECTION, LIVE PARAMETERS & EDITOR SYNC
   ========================================================================== */

function selectQuery(queryId, { run = true } = {}) {
  const query = LUXOPTICS_QUERIES.find((q) => q.id === queryId);
  if (!query) return;

  state.activeQueryId = query.id;
  state.activeStage = query.stage;
  state.paramValues = {};
  state.sortColIndex = null;
  state.sortDir = 'asc';
  state.rowFilter = '';
  dom.resultsFilter.value = '';

  for (const ctrl of query.controls || []) {
    state.paramValues[ctrl.key] = ctrl.defaultValue;
  }

  renderStageBar();
  renderQueryList();
  renderQueryBrief(query);
  renderParamControls(query);

  const sql = query.buildSql(state.paramValues);
  setEditorSql(sql, { flash: false });

  if (run && runner.ready) {
    runCurrentQuery();
  }
}

function renderQueryBrief(query) {
  dom.briefCode.textContent = query.code;
  dom.briefTitle.textContent = query.title;
  dom.briefQuestion.textContent = query.question;
  dom.briefNote.textContent = query.note;
  dom.conceptTags.innerHTML = (query.concepts || [])
    .map((tag) => `<span class="concept-tag">${tag}</span>`)
    .join('');
}

function renderParamControls(query) {
  const controls = query.controls || [];
  if (!controls.length) {
    dom.paramBar.hidden = true;
    dom.paramBar.innerHTML = '';
    return;
  }

  dom.paramBar.hidden = false;
  dom.paramBar.innerHTML = controls
    .map((ctrl) => {
      if (ctrl.type === 'pills') {
        const pills = ctrl.options
          .map((opt) => {
            const val = typeof opt === 'string' ? opt : opt.value;
            const label = typeof opt === 'string' ? opt : opt.label;
            const active = state.paramValues[ctrl.key] === val;
            return `<button type="button" class="param-pill ${active ? 'is-active' : ''}" data-param-key="${ctrl.key}" data-param-val="${val}" data-cursor="FILTER">${label}</button>`;
          })
          .join('');
        return `
          <div class="param-group">
            <span class="param-label">${ctrl.label}:</span>
            <div class="param-pills">${pills}</div>
          </div>`;
      }

      if (ctrl.type === 'range') {
        const current = state.paramValues[ctrl.key];
        const prefix = ctrl.prefix || '';
        return `
          <div class="param-group">
            <span class="param-label">${ctrl.label}</span>
            <div class="param-range-wrap">
              <input
                type="range"
                class="param-range"
                min="${ctrl.min}"
                max="${ctrl.max}"
                step="${ctrl.step}"
                value="${current}"
                data-param-range="${ctrl.key}"
                data-cursor="ADJUST"
              />
              <span class="param-range-val" data-range-readout="${ctrl.key}">${prefix}${Number(current).toLocaleString()}</span>
            </div>
          </div>`;
      }
      return '';
    })
    .join('');

  dom.paramBar.querySelectorAll('[data-param-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.paramKey;
      state.paramValues[key] = btn.dataset.paramVal;
      renderParamControls(query);
      setEditorSql(query.buildSql(state.paramValues), { flash: true });
      runCurrentQuery();
    });
  });

  dom.paramBar.querySelectorAll('[data-param-range]').forEach((input) => {
    input.addEventListener('input', () => {
      const key = input.dataset.paramRange;
      const ctrl = controls.find((c) => c.key === key);
      const val = Number(input.value);
      state.paramValues[key] = val;
      const readout = dom.paramBar.querySelector(`[data-range-readout="${key}"]`);
      if (readout) readout.textContent = `${ctrl?.prefix || ''}${val.toLocaleString()}`;
      setEditorSql(query.buildSql(state.paramValues), { flash: true });
      runCurrentQuery();
    });
  });
}

function setEditorSql(sql, { flash = false } = {}) {
  dom.sqlInput.value = sql;
  syncEditorVisuals();
  if (flash) {
    dom.editorCard.classList.remove('is-flash');
    void dom.editorCard.offsetWidth;
    dom.editorCard.classList.add('is-flash');
    setTimeout(() => dom.editorCard.classList.remove('is-flash'), 450);
  }
}

function syncEditorVisuals() {
  const code = dom.sqlInput.value;
  dom.codeHighlight.innerHTML = highlightSql(code);

  const lineCount = Math.max(1, code.split('\n').length);
  let nums = '';
  for (let i = 1; i <= lineCount; i++) {
    nums += i === lineCount ? String(i) : `${i}\n`;
  }
  dom.lineNumbers.textContent = nums;

  // Match height smoothly to content so there is no inner double scrollbar
  dom.sqlInput.style.height = 'auto';
  const targetH = Math.max(176, dom.codeHighlight.scrollHeight);
  dom.sqlInput.style.height = `${targetH}px`;

  // Live table extraction for chips & schema constellation sync
  const tables = runner.extractTables(code);
  renderTouchedTables(tables);
  if (schemaGraph) {
    schemaGraph.setActiveTables(tables);
  }
}

function renderTouchedTables(tables) {
  if (!tables.length) {
    dom.touchedTables.innerHTML = '';
    return;
  }
  dom.touchedTables.innerHTML = tables
    .map(
      (t) =>
        `<button type="button" class="table-chip" data-inspect-table="${t}" data-cursor="INSPECT // ${t.toUpperCase()}">${t}</button>`
    )
    .join('');

  dom.touchedTables.querySelectorAll('[data-inspect-table]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (schemaGraph) {
        schemaGraph.selectTable(btn.dataset.inspectTable);
        document.querySelector('.schema-section')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
}

/* ==========================================================================
   QUERY EXECUTION & SORTABLE RESULTS GRID
   ========================================================================== */

function runCurrentQuery() {
  const sql = dom.sqlInput.value;
  const res = runner.execute(sql);
  state.lastResult = res;
  state.sortColIndex = null;
  state.sortDir = 'asc';

  if (schemaGraph && res.tables) {
    schemaGraph.setActiveTables(res.tables);
  }
  renderResults();
}

function formatCellValue(colName, val) {
  if (val === null || val === undefined) {
    return { html: '<span class="null-pill">NULL</span>', isNum: false, isNegFlag: false };
  }

  const isNum = typeof val === 'number';
  if (isNum) {
    const isNegFlag = colName === 'system_qty_on_hand' && val < 0;
    if (CURRENCY_COLS.has(colName)) {
      const formatted = val.toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: Number.isInteger(val) && Math.abs(val) >= 1000 ? 0 : 2,
        maximumFractionDigits: 2
      });
      return { html: formatted, isNum: true, isNegFlag };
    }
    return { html: val.toLocaleString('en-US'), isNum: true, isNegFlag };
  }

  const escaped = String(val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return { html: escaped, isNum: false, isNegFlag: false };
}

function getProcessedRows(result) {
  let rows = result.rows.slice();

  if (state.rowFilter.trim()) {
    const needle = state.rowFilter.trim().toLowerCase();
    rows = rows.filter((row) =>
      row.some((cell) => cell !== null && String(cell).toLowerCase().includes(needle))
    );
  }

  if (state.sortColIndex !== null) {
    const idx = state.sortColIndex;
    const mult = state.sortDir === 'asc' ? 1 : -1;
    rows.sort((a, b) => {
      const av = a[idx];
      const bv = b[idx];
      if (av === bv) return 0;
      if (av === null || av === undefined) return 1;
      if (bv === null || bv === undefined) return -1;
      if (typeof av === 'number' && typeof bv === 'number') {
        return (av - bv) * mult;
      }
      return String(av).localeCompare(String(bv)) * mult;
    });
  }

  return rows;
}

function renderResults() {
  const res = state.lastResult;
  if (!res) return;

  if (!res.ok) {
    dom.resultsMeta.textContent = 'Query error';
    dom.resultsBody.innerHTML = `<div class="results-error">${escapeHtml(res.error)}</div>`;
    return;
  }

  const rows = getProcessedRows(res);
  const ms = res.elapsedMs < 0.1 ? '< 0.1' : res.elapsedMs.toFixed(1);
  const filterNote =
    state.rowFilter.trim() && rows.length !== res.rowCount
      ? ` (filtered from ${res.rowCount.toLocaleString()})`
      : '';

  if (res.statementType === 'write' && !res.columns.length) {
    const changed = Number(res.changedRows || 0);
    dom.resultsMeta.textContent = `Write complete · ${changed.toLocaleString()} ${changed === 1 ? 'row' : 'rows'} changed · ${ms} ms`;
    dom.resultsBody.innerHTML = `<div class="results-write-success"><strong>Statement executed successfully.</strong><span>${changed ? `${changed.toLocaleString()} row(s) affected.` : 'The statement completed. DDL statements may not report affected rows.'}</span><small>Changes exist only in this browser session until you export the database.</small></div>`;
    return;
  }

  dom.resultsMeta.textContent = `${rows.length.toLocaleString()} ${rows.length === 1 ? 'row' : 'rows'}${filterNote} · ${res.columns.length} cols · ${ms} ms`;

  if (!rows.length) {
    dom.resultsBody.innerHTML =
      '<div class="results-placeholder">0 rows returned. Try adjusting your filter condition or WHERE clause.</div>';
    return;
  }

  const MAX_RENDER = 250;
  const visibleRows = rows.slice(0, MAX_RENDER);

  const thead = res.columns
    .map((col, idx) => {
      const sorted = state.sortColIndex === idx;
      const glyph = sorted ? (state.sortDir === 'asc' ? '▲' : '▼') : '↕';
      return `<th class="${sorted ? 'is-sorted' : ''}" data-sort-col="${idx}" data-cursor="SORT">${escapeHtml(col)}<span class="sort-glyph">${glyph}</span></th>`;
    })
    .join('');

  const tbody = visibleRows
    .map(
      (row) =>
        `<tr>${row
          .map((val, idx) => {
            const cell = formatCellValue(res.columns[idx], val);
            const classes = [cell.isNum ? 'is-num' : '', cell.isNegFlag ? 'is-flag-neg' : '']
              .filter(Boolean)
              .join(' ');
            return `<td class="${classes}" title="${escapeHtml(val === null ? 'NULL' : String(val))}">${cell.html}</td>`;
          })
          .join('')}</tr>`
    )
    .join('');

  const capBanner =
    rows.length > MAX_RENDER
      ? `<div class="results-placeholder" style="padding:10px 14px; border-top:1px solid var(--line);">Showing first ${MAX_RENDER} of ${rows.length.toLocaleString()} rows in view · Export CSV includes all ${rows.length.toLocaleString()} rows.</div>`
      : '';

  dom.resultsBody.innerHTML = `
    <table class="data-table">
      <thead><tr>${thead}</tr></thead>
      <tbody>${tbody}</tbody>
    </table>
    ${capBanner}
  `;

  dom.resultsBody.querySelectorAll('[data-sort-col]').forEach((th) => {
    th.addEventListener('click', () => {
      const colIdx = Number(th.dataset.sortCol);
      if (state.sortColIndex === colIdx) {
        state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortColIndex = colIdx;
        state.sortDir = 'asc';
      }
      renderResults();
    });
  });
}

/* ==========================================================================
   EDITOR & BUTTON EVENTS
   ========================================================================== */

function wireEditorEvents() {
  dom.sqlInput.addEventListener('input', syncEditorVisuals);

  dom.sqlInput.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      runCurrentQuery();
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const start = dom.sqlInput.selectionStart;
      const end = dom.sqlInput.selectionEnd;
      const val = dom.sqlInput.value;
      dom.sqlInput.value = `${val.slice(0, start)}    ${val.slice(end)}`;
      dom.sqlInput.selectionStart = dom.sqlInput.selectionEnd = start + 4;
      syncEditorVisuals();
    }
  });

  dom.btnRun.addEventListener('click', runCurrentQuery);

  dom.btnResetSeed?.addEventListener('click', () => {
    if (!runner.ready) return;
    if (!window.confirm('Restore the original LuxOptics seed database? All unexported changes in this browser session will be lost.')) return;
    try {
      runner.reset();
      state.rowFilter = '';
      dom.resultsFilter.value = '';
      runCurrentQuery();
      dom.resultsMeta.textContent = 'Seed database restored · original LuxOptics data loaded';
    } catch (err) {
      dom.resultsBody.innerHTML = `<div class="results-error">${escapeHtml(err.message)}</div>`;
    }
  });

  dom.btnExportDatabase?.addEventListener('click', () => {
    try {
      const bytes = runner.exportDatabase();
      const blob = new Blob([bytes], { type: 'application/x-sqlite3' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'LuxOptics-session-backup.sqlite';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      dom.resultsMeta.textContent = `Database export failed: ${err.message}`;
    }
  });

  dom.btnReset.addEventListener('click', () => {
    const query = getActiveQuery();
    setEditorSql(query.buildSql(state.paramValues), { flash: true });
    runCurrentQuery();
  });

  dom.btnCopy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(dom.sqlInput.value);
      const prev = dom.btnCopy.textContent;
      dom.btnCopy.textContent = 'Copied ✓';
      setTimeout(() => (dom.btnCopy.textContent = prev), 1200);
    } catch {
      dom.btnCopy.textContent = 'Select & ⌘C';
      setTimeout(() => (dom.btnCopy.textContent = 'Copy'), 1500);
    }
  });

  dom.resultsFilter.addEventListener('input', (e) => {
    state.rowFilter = e.target.value;
    renderResults();
  });

  dom.btnExportCsv.addEventListener('click', () => {
    if (!state.lastResult || !state.lastResult.ok || !state.lastResult.columns.length) return;
    const rows = getProcessedRows(state.lastResult);
    exportRowsToCsv(state.lastResult.columns, rows, `luxoptics-${state.activeQueryId}.csv`);
  });
}

/* ==========================================================================
   BOOT
   ========================================================================== */

async function boot() {
  initThemeSwitcher();
  initSubtleScramble();
  initOpticalCursor(dom.btnReticleToggle);
  renderTrackNav();
  renderActiveTrackView();
  wireEditorEvents();

  schemaGraph = new SchemaConstellation({
    svgEl: dom.schemaSvg,
    inspectorEl: dom.schemaInspector,
    runner,
    onLoadTableQuery: (tableName) => {
      state.activeStage = 'playground';
      state.activeQueryId = 'lab-sandbox';
      renderStageBar();
      renderQueryList();
      renderQueryBrief(getActiveQuery());
      renderParamControls(getActiveQuery());
      setEditorSql(`-- Live preview of ${tableName}\nSELECT *\nFROM ${tableName}\nLIMIT 25;`, { flash: true });
      runCurrentQuery();
      dom.editorCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // Render initial UI immediately while WASM boots
  selectQuery(LUXOPTICS_QUERIES[0].id, { run: false });
  schemaGraph.render();

  try {
    await runner.init('./assets/data/LuxOptics.sqlite');
    dom.engineStatus.classList.add('is-ready');
    dom.engineStatus.querySelector('.engine-status-text').textContent = 'SQLite WASM · Ready';
    if (dom.statDbSize) dom.statDbSize.textContent = `${runner.dbSizeKb} KB`;
    schemaGraph.renderInspector();
    runCurrentQuery();
  } catch (err) {
    dom.engineStatus.classList.add('is-error');
    dom.engineStatus.querySelector('.engine-status-text').textContent = 'Engine Error';
    dom.resultsBody.innerHTML = `<div class="results-error">Failed to load LuxOptics.sqlite: ${err.message}</div>`;
  }
}

boot();
