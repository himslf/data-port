/**
 * Interactive ServiceNow CSA Exam Prep Studio
 * Renders the 6-tab Daily Recall & Mental-Map workbench inside Track 01 · ServiceNow.
 */

const MASTERY_KEY = 'data-himslf-csa-mastery-v1';

const SN_TABS = [
  { id: 'boundaries', code: '01', label: 'Tool Boundaries', sub: '10 look-alike pairs' },
  { id: 'execution', code: '02', label: 'Execution Order', sub: 'BR · ACL · Coalesce' },
  { id: 'navigation', code: '03', label: 'Nav Trails', sub: 'All menu & shortcuts' },
  { id: 'domains', code: '04', label: '6 Exam Domains', sub: 'Jan 2026 blueprint' },
  { id: 'traps', code: '05', label: 'Traps & Rules', sub: '10 golden rules' },
  { id: 'recall', code: '06', label: 'Recall & Quiz', sub: '18 cards · 18 Qs' }
];

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Safely formats inline `code` and **bold** spans after HTML-escaping.
 */
function formatInline(value) {
  return escapeHtml(value)
    .replace(/`([^`]+)`/g, '<code class="sn-code">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function loadMastery() {
  try {
    const raw = JSON.parse(localStorage.getItem(MASTERY_KEY) || '{}');
    return raw && typeof raw === 'object' ? raw : {};
  } catch {
    return {};
  }
}

function saveMastery(map) {
  try {
    localStorage.setItem(MASTERY_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function renderServiceNowStudio({ container, curriculum, onBackToSql }) {
  const studioState = {
    activeTab: 'boundaries',
    boundaryFilter: '',
    navFilter: '',
    glossaryFilter: '',
    flashcardFilter: 'all', // 'all' | 'core' | 'drill'
    flashcardOrder: curriculum.flashcards.map((c) => c.id),
    revealedCards: new Set(),
    mastery: loadMastery(), // id -> 'mastered' | 'drill'
    quizAnswers: new Map() // index -> chosenOptionIndex
  };

  function renderHero() {
    const stats = (curriculum.stats || [])
      .map(
        ([value, label]) => `
        <div class="curriculum-stat">
          <strong>${escapeHtml(value)}</strong>
          <span>${escapeHtml(label)}</span>
        </div>`
      )
      .join('');

    const protocol = curriculum.dailyProtocol;
    const protocolHtml = protocol
      ? `
        <div class="sn-protocol">
          <div class="sn-protocol-head">${escapeHtml(protocol.label)}</div>
          <p class="sn-protocol-lead">${escapeHtml(protocol.lead)}</p>
          <div class="sn-protocol-qs">
            ${protocol.questions.map((q) => `<div class="sn-protocol-q">${escapeHtml(q)}</div>`).join('')}
          </div>
          <p class="sn-protocol-action">${escapeHtml(protocol.action)}</p>
        </div>`
      : '';

    return `
      <div class="curriculum-hero sn-hero">
        <span class="roadmap-kicker">${escapeHtml(curriculum.eyebrow)}</span>
        <h2 class="roadmap-title">${escapeHtml(curriculum.title)}</h2>
        <p class="roadmap-desc">${escapeHtml(curriculum.intro)}</p>
        <div class="curriculum-stats sn-stats-4">${stats}</div>
        ${protocolHtml}
        <div class="curriculum-notice">${escapeHtml(curriculum.notice)}</div>
      </div>`;
  }

  function renderTabs() {
    return `
      <div class="sn-tab-bar" role="tablist" aria-label="ServiceNow CSA study sections">
        ${SN_TABS.map((tab) => {
          const active = tab.id === studioState.activeTab;
          return `
            <button
              type="button"
              role="tab"
              aria-selected="${active}"
              class="sn-tab ${active ? 'is-active' : ''}"
              data-sn-tab="${tab.id}"
            >
              <div class="sn-tab-top">
                <span class="sn-tab-code">${tab.code}</span>
                <span>${escapeHtml(tab.label)}</span>
              </div>
              <span class="sn-tab-sub">${escapeHtml(tab.sub)}</span>
            </button>`;
        }).join('')}
      </div>`;
  }

  function renderBoundariesTab() {
    const q = studioState.boundaryFilter.trim().toLowerCase();
    const items = curriculum.toolBoundaries.filter((item) => {
      if (!q) return true;
      return [
        item.pair,
        item.constraint,
        item.first.name,
        item.first.when,
        item.second.name,
        item.second.when,
        item.examHook
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    const cards = items
      .map(
        (item, idx) => `
        <article class="sn-boundary-card">
          <div class="sn-boundary-head">
            <div>
              <span class="sn-chip">PAIR ${String(idx + 1).padStart(2, '0')}</span>
              <h3>${escapeHtml(item.pair)}</h3>
            </div>
            <span class="sn-constraint">${escapeHtml(item.constraint)}</span>
          </div>
          <div class="sn-boundary-cols">
            <div class="sn-boundary-col">
              <div class="sn-col-label">PICK ${escapeHtml(item.first.name.toUpperCase())} WHEN…</div>
              <p>${formatInline(item.first.when)}</p>
              <div class="sn-pdi-path"><span>PDI:</span> <code>${escapeHtml(item.first.pdi)}</code></div>
              <p class="sn-caution">${formatInline(item.first.caution)}</p>
            </div>
            <div class="sn-boundary-col">
              <div class="sn-col-label is-second">PICK ${escapeHtml(item.second.name.toUpperCase())} WHEN…</div>
              <p>${formatInline(item.second.when)}</p>
              <div class="sn-pdi-path"><span>PDI:</span> <code>${escapeHtml(item.second.pdi)}</code></div>
              <p class="sn-caution">${formatInline(item.second.caution)}</p>
            </div>
          </div>
          <div class="sn-exam-hook">
            <span>EXAM HOOK</span>
            <p>${formatInline(item.examHook)}</p>
          </div>
        </article>`
      )
      .join('');

    return `
      <div class="sn-panel-toolbar">
        <div>
          <div class="curriculum-section-head sn-head-tight">
            <span>01 · CHOOSING THE RIGHT TOOL UNDER CONSTRAINTS</span>
          </div>
          <p class="sn-panel-sub">The CSA exam loves look-alike features. Lock in the exact constraint that forces one tool over its neighbor.</p>
        </div>
        <input
          type="search"
          id="sn-boundary-search"
          class="results-search sn-filter-input"
          placeholder="Filter pairs (e.g. Policy, ACL, Update Set)…"
          value="${escapeHtml(studioState.boundaryFilter)}"
          aria-label="Filter tool boundary pairs"
        />
      </div>
      <div class="sn-boundary-list">
        ${cards || '<div class="results-placeholder">No matching tool pairs. Clear the filter to view all 10 look-alike pairs.</div>'}
      </div>`;
  }

  function renderExecutionTab() {
    const blocks = curriculum.executionSequences
      .map((seq) => {
        let body = '';
        if (seq.steps) {
          body = `
            <ol class="sn-seq-steps">
              ${seq.steps
                .map(
                  (s) => `
                  <li class="sn-seq-step">
                    <div class="sn-seq-step-head">
                      <strong>${escapeHtml(s.step)}</strong>
                      <span>${escapeHtml(s.timing)}</span>
                    </div>
                    <p>${formatInline(s.detail)}</p>
                  </li>`
                )
                .join('')}
            </ol>`;
        } else if (seq.axes) {
          body = `
            <div class="sn-acl-axes">
              ${seq.axes
                .map(
                  (axis) => `
                  <div class="sn-acl-axis">
                    <h4>${escapeHtml(axis.heading)}</h4>
                    <div class="sn-acl-gates">
                      ${axis.items
                        .map(
                          (g) => `
                          <div class="sn-acl-gate">
                            <strong>${escapeHtml(g.label)}</strong>
                            <p>${formatInline(g.detail)}</p>
                          </div>`
                        )
                        .join('')}
                    </div>
                  </div>`
                )
                .join('')}
            </div>`;
        }

        return `
          <section class="sn-seq-card">
            <div class="sn-seq-head">
              <span class="sn-chip">${escapeHtml(seq.code)}</span>
              <div>
                <h3>${escapeHtml(seq.title)}</h3>
                <p>${escapeHtml(seq.subtitle)}</p>
              </div>
            </div>
            ${body}
            <div class="sn-exam-hook">
              <span>MENTAL HOOK</span>
              <p>${formatInline(seq.mentalHook)}</p>
            </div>
          </section>`;
      })
      .join('');

    return `
      <div class="curriculum-section-head sn-head-tight">
        <span>02 · ORDER OF EXECUTION &amp; EVALUATION RULES</span>
        <small>Lock these exact vertical sequences in memory for “What runs first?” and “Why was this user blocked?” questions.</small>
      </div>
      <div class="sn-seq-grid">${blocks}</div>`;
  }

  function renderNavigationTab() {
    const q = studioState.navFilter.trim().toLowerCase();
    const rows = curriculum.navTrails.filter((t) => {
      if (!q) return true;
      return [t.feature, t.path, t.anchor, t.domain].join(' ').toLowerCase().includes(q);
    });

    const tableRows = rows
      .map(
        (t) => `
        <tr>
          <th>
            <div class="sn-nav-feature">${escapeHtml(t.feature)}</div>
            <span class="sn-nav-domain">${escapeHtml(t.domain)}</span>
          </th>
          <td><code class="sn-path-pill">${escapeHtml(t.path)}</code></td>
          <td>${formatInline(t.anchor)}</td>
        </tr>`
      )
      .join('');

    const shortcuts = curriculum.filterShortcuts
      .map(
        ([cmd, desc]) => `
        <div class="sn-shortcut-item">
          <code class="sn-path-pill">${escapeHtml(cmd)}</code>
          <p>${formatInline(desc)}</p>
        </div>`
      )
      .join('');

    return `
      <div class="sn-panel-toolbar">
        <div>
          <div class="curriculum-section-head sn-head-tight">
            <span>03 · EXACT SERVICENOW TERMINOLOGY &amp; NAVIGATION TRAILS</span>
          </div>
          <p class="sn-panel-sub">Know where settings live inside the All menu and keep exact exam vocabulary ready.</p>
        </div>
        <input
          type="search"
          id="sn-nav-search"
          class="results-search sn-filter-input"
          placeholder="Search trails (e.g. VTB, CMDB, ACL, Plugins)…"
          value="${escapeHtml(studioState.navFilter)}"
          aria-label="Filter navigation trails"
        />
      </div>

      <section class="curriculum-reference sn-ref-flush">
        <div class="curriculum-table-wrap">
          <table class="curriculum-table sn-nav-table">
            <thead>
              <tr>
                <th>Platform Feature / Term</th>
                <th>Typical Navigation / Location</th>
                <th>Exam Anchor (Exact Words to Remember)</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows || '<tr><td colspan="3">No matching navigation trails.</td></tr>'}
            </tbody>
          </table>
        </div>
      </section>

      <section class="curriculum-reference">
        <div class="curriculum-section-head">
          <span>FILTER NAVIGATOR POWER SHORTCUTS</span>
          <small>Type directly into the All menu filter bar and press Enter</small>
        </div>
        <div class="sn-shortcut-grid">${shortcuts}</div>
      </section>`;
  }

  function renderDomainsTab() {
    const weights = [
      { label: 'D1 · Overview', pct: 7 },
      { label: 'D2 · Config', pct: 10 },
      { label: 'D3 · Collab', pct: 20 },
      { label: 'D4 · Self-Svc', pct: 20 },
      { label: 'D5 · DB & Sec', pct: 30, highlight: true },
      { label: 'D6 · Migration', pct: 13 }
    ];

    const weightBar = `
      <div class="sn-weight-card">
        <div class="sn-weight-head">
          <span>JAN 2026 CSA BLUEPRINT WEIGHTING (60 QUESTIONS · 90 MIN)</span>
          <small>Domain 5 alone = 30% of the exam</small>
        </div>
        <div class="sn-weight-bar" aria-label="CSA exam domain weights">
          ${weights
            .map(
              (w) => `
              <div class="sn-weight-seg ${w.highlight ? 'is-largest' : ''}" style="flex:${w.pct}" title="${w.label}: ${w.pct}%">
                <span>${w.pct}%</span>
              </div>`
            )
            .join('')}
        </div>
        <div class="sn-weight-legend">
          ${weights
            .map(
              (w) => `<span class="${w.highlight ? 'is-largest' : ''}">${w.label} (${w.pct}%)</span>`
            )
            .join('')}
        </div>
      </div>`;

    const domainLessons = curriculum.domains
      .map(
        (d, idx) => `
        <details class="curriculum-lesson" ${idx === 4 || idx === 0 ? 'open' : ''}>
          <summary>
            <span class="lesson-index">${escapeHtml(d.num)}</span>
            <span class="lesson-heading">
              <strong>${escapeHtml(d.title)}</strong>
              <small>${escapeHtml(d.level)}</small>
            </span>
            <span class="lesson-weight">${escapeHtml(d.weight)}</span>
          </summary>
          <div class="lesson-content">
            <div class="sn-domain-hook">
              <span>MENTAL HOOKS</span>
              <p>${formatInline(d.mentalHook)}</p>
            </div>
            <p>${formatInline(d.body)}</p>
            <ul>${d.bullets.map((b) => `<li>${formatInline(b)}</li>`).join('')}</ul>
            <div class="lesson-example">
              <span>5-MINUTE PDI SANDBOX DRILL</span>
              <pre>${escapeHtml(d.pdiDrill)}</pre>
            </div>
            <div class="lesson-tip">
              <strong>Exam nuance</strong>
              <p>${formatInline(d.tip)}</p>
            </div>
          </div>
        </details>`
      )
      .join('');

    return `
      <div class="curriculum-section-head sn-head-tight">
        <span>04 · THE 6 CORE CSA EXAM DOMAINS</span>
        <small>When clicking around your PDI, consciously tag every module to its home domain.</small>
      </div>
      ${weightBar}
      ${domainLessons}`;
  }

  function renderTrapsTab() {
    const debugCompass = `
      <div class="sn-debug-compass">
        <div class="sn-debug-side">
          <span class="sn-chip">BEFORE SAVING · CLIENT-SIDE</span>
          <h4>Field value or state looks wrong immediately on screen?</h4>
          <p>Inspect <strong>UI Policies</strong>, <strong>Client Scripts</strong> (<code class="sn-code">onLoad</code> / <code class="sn-code">onChange</code> / <code class="sn-code">onSubmit</code>), and <strong>Field Watcher</strong>.</p>
        </div>
        <div class="sn-debug-side is-server">
          <span class="sn-chip is-second">AFTER SAVING / IMPORT · SERVER-SIDE</span>
          <h4>Change fails on submit, import, API, or permission check?</h4>
          <p>Inspect <strong>Business Rules</strong>, <strong>Data Policies</strong>, and <strong>ACLs</strong> (Table → Field; Roles → Condition → Script).</p>
        </div>
      </div>`;

    const trapCards = curriculum.traps
      .map(
        (t) => `
        <article class="sn-trap-card">
          <div class="sn-trap-top">
            <span class="sn-chip">${escapeHtml(t.code)}</span>
            <h3>${formatInline(t.rule)}</h3>
          </div>
          <p class="sn-trap-why">${formatInline(t.why)}</p>
          <div class="sn-trap-fix">
            <span>GOLDEN RULE</span>
            <p>${formatInline(t.fix)}</p>
          </div>
        </article>`
      )
      .join('');

    return `
      <div class="curriculum-section-head sn-head-tight">
        <span>05 · CLASSIC EXAM TRAPS &amp; GOLDEN RULES</span>
        <small>Keep these short rules top-of-mind so wording tricks don’t catch you under exam pressure.</small>
      </div>
      ${debugCompass}
      <div class="sn-trap-grid">${trapCards}</div>`;
  }

  function renderRecallTab() {
    const cardMap = new Map(curriculum.flashcards.map((c) => [c.id, c]));
    const orderedCards = studioState.flashcardOrder.map((id) => cardMap.get(id)).filter(Boolean);
    const filteredCards = orderedCards.filter((c) => {
      if (studioState.flashcardFilter === 'core') return c.tag.startsWith('DAILY CORE');
      if (studioState.flashcardFilter === 'drill') return studioState.mastery[c.id] === 'drill';
      return true;
    });

    const masteredCount = curriculum.flashcards.filter((c) => studioState.mastery[c.id] === 'mastered').length;
    const drillCount = curriculum.flashcards.filter((c) => studioState.mastery[c.id] === 'drill').length;

    const flashcardsHtml = filteredCards
      .map((card, idx) => {
        const revealed = studioState.revealedCards.has(card.id);
        const status = studioState.mastery[card.id] || '';
        return `
          <article class="sn-flashcard ${revealed ? 'is-revealed' : ''} ${status ? `is-${status}` : ''}">
            <div class="sn-fc-top">
              <span class="sn-fc-tag">${escapeHtml(card.tag)}</span>
              <span class="sn-fc-num">#${String(idx + 1).padStart(2, '0')}</span>
            </div>
            <button type="button" class="sn-fc-trigger" data-fc-toggle="${card.id}" aria-expanded="${revealed}">
              <span class="sn-fc-q">${formatInline(card.q)}</span>
              <span class="sn-fc-hint">${revealed ? 'Hide answer ▲' : 'Reveal answer ▼'}</span>
            </button>
            ${
              revealed
                ? `<div class="sn-fc-answer">
                    <p>${formatInline(card.a)}</p>
                    <div class="sn-fc-actions">
                      <button type="button" class="sn-mini-btn ${status === 'mastered' ? 'is-on' : ''}" data-fc-mark="${card.id}" data-fc-state="mastered">✓ Locked In</button>
                      <button type="button" class="sn-mini-btn is-warn ${status === 'drill' ? 'is-on' : ''}" data-fc-mark="${card.id}" data-fc-state="drill">⚑ Needs 5-Min PDI Drill</button>
                    </div>
                  </div>`
                : ''
            }
          </article>`;
      })
      .join('');

    // Quiz scoring
    let answered = 0;
    let correct = 0;
    curriculum.practice.forEach((item, idx) => {
      if (studioState.quizAnswers.has(idx)) {
        answered += 1;
        if (studioState.quizAnswers.get(idx) === item.answer) correct += 1;
      }
    });

    const quizHtml = curriculum.practice
      .map((item, idx) => {
        const chosen = studioState.quizAnswers.has(idx) ? studioState.quizAnswers.get(idx) : null;
        const isDone = chosen !== null;
        const isRight = chosen === item.answer;
        return `
          <article class="sn-quiz-card ${isDone ? (isRight ? 'is-correct' : 'is-wrong') : ''}">
            <div class="sn-quiz-head">
              <span class="sn-chip">Q${String(idx + 1).padStart(2, '0')}</span>
              <span class="sn-quiz-domain">${escapeHtml(item.domain)}</span>
            </div>
            <p class="sn-quiz-q">${formatInline(item.q)}</p>
            <div class="sn-quiz-options">
              ${item.options
                .map((opt, optIdx) => {
                  let cls = 'sn-opt-btn';
                  if (isDone) {
                    if (optIdx === item.answer) cls += ' is-correct-opt';
                    else if (optIdx === chosen) cls += ' is-wrong-opt';
                  }
                  return `
                    <button type="button" class="${cls}" data-quiz-q="${idx}" data-quiz-opt="${optIdx}">
                      <span class="sn-opt-letter">${String.fromCharCode(65 + optIdx)}</span>
                      <span>${formatInline(opt)}</span>
                    </button>`;
                })
                .join('')}
            </div>
            ${
              isDone
                ? `<div class="quiz-answer sn-quiz-explain">
                    <strong>${isRight ? '✓ Correct' : `✕ Correct answer: ${String.fromCharCode(65 + item.answer)}`}</strong>
                    <p>${formatInline(item.why)}</p>
                  </div>`
                : ''
            }
          </article>`;
      })
      .join('');

    return `
      <section class="sn-recall-block">
        <div class="sn-panel-toolbar">
          <div>
            <div class="curriculum-section-head sn-head-tight">
              <span>06A · DAILY 60-SECOND SELF-CHECK (MENTAL FLASHCARDS)</span>
            </div>
            <p class="sn-panel-sub">Click a question to reveal the answer. Track progress locally: <strong>${masteredCount}</strong> locked in · <strong>${drillCount}</strong> flagged for PDI drill.</p>
          </div>
          <div class="sn-fc-controls">
            <button type="button" class="param-pill ${studioState.flashcardFilter === 'all' ? 'is-active' : ''}" data-fc-filter="all">All (${curriculum.flashcards.length})</button>
            <button type="button" class="param-pill ${studioState.flashcardFilter === 'core' ? 'is-active' : ''}" data-fc-filter="core">Daily Core (7)</button>
            <button type="button" class="param-pill ${studioState.flashcardFilter === 'drill' ? 'is-active' : ''}" data-fc-filter="drill">PDI Drill (${drillCount})</button>
            <button type="button" class="btn-ghost" id="sn-fc-shuffle">Shuffle</button>
            <button type="button" class="btn-ghost" id="sn-fc-reveal-all">${studioState.revealedCards.size >= filteredCards.length && filteredCards.length ? 'Hide All' : 'Reveal All'}</button>
          </div>
        </div>
        <div class="sn-fc-grid">
          ${flashcardsHtml || '<div class="results-placeholder">No flashcards match this filter yet. Flag tricky cards with “Needs 5-Min PDI Drill” to build your sandbox queue.</div>'}
        </div>
      </section>

      <section class="sn-recall-block">
        <div class="sn-panel-toolbar">
          <div>
            <div class="curriculum-section-head sn-head-tight">
              <span>06B · INTERACTIVE CSA SCENARIO PRACTICE EXAM</span>
            </div>
            <p class="sn-panel-sub">Click an option on any scenario to grade it immediately and see the exact platform constraint behind the answer.</p>
          </div>
          <div class="sn-quiz-scorebar">
            <span class="sn-score-pill">SCORE: <strong>${correct} / ${answered}</strong> <small>(${curriculum.practice.length} total)</small></span>
            <button type="button" class="btn-ghost" id="sn-quiz-reset">Reset Quiz</button>
          </div>
        </div>
        <div class="sn-quiz-list">${quizHtml}</div>
      </section>`;
  }

  function renderSidebar() {
    const q = studioState.glossaryFilter.trim().toLowerCase();
    const glossaryRows = (curriculum.glossary || [])
      .filter(([term, def]) => !q || `${term} ${def}`.toLowerCase().includes(q))
      .map(
        ([term, def]) => `
        <tr>
          <th>${escapeHtml(term)}</th>
          <td>${formatInline(def)}</td>
        </tr>`
      )
      .join('');

    const officialLinks = (curriculum.official || [])
      .map(
        ([label, url]) =>
          `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`
      )
      .join('');

    return `
      <aside class="curriculum-side">
        <section class="curriculum-reference">
          <div class="curriculum-section-head">
            <span>QUICK GLOSSARY</span>
          </div>
          <input
            type="search"
            id="sn-glossary-search"
            class="results-search sn-side-search"
            placeholder="Search terms…"
            value="${escapeHtml(studioState.glossaryFilter)}"
            aria-label="Filter ServiceNow glossary"
          />
          <div class="curriculum-table-wrap">
            <table class="curriculum-table glossary-table">
              <tbody>${glossaryRows || '<tr><td colspan="2">No matching terms.</td></tr>'}</tbody>
            </table>
          </div>
        </section>
        <section class="curriculum-reference official-links">
          <div class="curriculum-section-head"><span>OFFICIAL RESOURCES</span></div>
          ${officialLinks}
        </section>
        <button type="button" class="btn-primary curriculum-back" id="btn-back-sql">Open 03 · SQL Workbench →</button>
      </aside>`;
  }

  function renderActiveTabContent() {
    switch (studioState.activeTab) {
      case 'execution':
        return renderExecutionTab();
      case 'navigation':
        return renderNavigationTab();
      case 'domains':
        return renderDomainsTab();
      case 'traps':
        return renderTrapsTab();
      case 'recall':
        return renderRecallTab();
      case 'boundaries':
      default:
        return renderBoundariesTab();
    }
  }

  function paint({ focusSelector = null, cursorPos = null } = {}) {
    container.innerHTML = `
      <div class="curriculum-shell sn-studio">
        ${renderHero()}
        ${renderTabs()}
        <div class="curriculum-layout">
          <div class="curriculum-main">${renderActiveTabContent()}</div>
          ${renderSidebar()}
        </div>
      </div>`;

    wireEvents();

    if (focusSelector) {
      const el = container.querySelector(focusSelector);
      if (el) {
        el.focus();
        if (cursorPos !== null && typeof el.setSelectionRange === 'function') {
          el.setSelectionRange(cursorPos, cursorPos);
        }
      }
    }
  }

  function wireEvents() {
    container.querySelectorAll('[data-sn-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        studioState.activeTab = btn.dataset.snTab;
        paint();
      });
    });

    container.querySelector('#sn-boundary-search')?.addEventListener('input', (e) => {
      studioState.boundaryFilter = e.target.value;
      paint({ focusSelector: '#sn-boundary-search', cursorPos: e.target.selectionStart });
    });

    container.querySelector('#sn-nav-search')?.addEventListener('input', (e) => {
      studioState.navFilter = e.target.value;
      paint({ focusSelector: '#sn-nav-search', cursorPos: e.target.selectionStart });
    });

    container.querySelector('#sn-glossary-search')?.addEventListener('input', (e) => {
      studioState.glossaryFilter = e.target.value;
      paint({ focusSelector: '#sn-glossary-search', cursorPos: e.target.selectionStart });
    });

    container.querySelectorAll('[data-fc-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.fcToggle;
        if (studioState.revealedCards.has(id)) studioState.revealedCards.delete(id);
        else studioState.revealedCards.add(id);
        paint();
      });
    });

    container.querySelectorAll('[data-fc-mark]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.fcMark;
        const nextState = btn.dataset.fcState;
        if (studioState.mastery[id] === nextState) delete studioState.mastery[id];
        else studioState.mastery[id] = nextState;
        saveMastery(studioState.mastery);
        paint();
      });
    });

    container.querySelectorAll('[data-fc-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        studioState.flashcardFilter = btn.dataset.fcFilter;
        paint();
      });
    });

    container.querySelector('#sn-fc-shuffle')?.addEventListener('click', () => {
      const arr = studioState.flashcardOrder.slice();
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      studioState.flashcardOrder = arr;
      studioState.revealedCards.clear();
      paint();
    });

    container.querySelector('#sn-fc-reveal-all')?.addEventListener('click', () => {
      const cardIds = curriculum.flashcards.map((c) => c.id);
      if (studioState.revealedCards.size >= cardIds.length) {
        studioState.revealedCards.clear();
      } else {
        cardIds.forEach((id) => studioState.revealedCards.add(id));
      }
      paint();
    });

    container.querySelectorAll('[data-quiz-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.dataset.quizQ);
        const optIdx = Number(btn.dataset.quizOpt);
        studioState.quizAnswers.set(qIdx, optIdx);
        paint();
      });
    });

    container.querySelector('#sn-quiz-reset')?.addEventListener('click', () => {
      studioState.quizAnswers.clear();
      paint();
    });

    container.querySelector('#btn-back-sql')?.addEventListener('click', () => {
      if (typeof onBackToSql === 'function') onBackToSql();
    });
  }

  paint();
}
