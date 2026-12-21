/**
 * Modular Portfolio Track Registry for data.himslf.com
 * Flip `status: 'active'` and attach a workspace module when a new discipline is ready.
 */
export const PORTFOLIO_TRACKS = [
  {
    id: 'sql',
    index: '01',
    label: 'SQL',
    status: 'active',
    tagline: 'Interactive relational querying & retail operations analysis',
    description:
      'Live in-browser SQLite engine running against the LuxOptics retail dataset. Starting with Foundations (SELECT, WHERE, logical operators, pattern matching) and scaling into multi-table joins, CTEs, window functions, and discrepancy audits.',
    projects: [
      {
        id: 'luxoptics',
        code: 'PRJ-01',
        name: 'LuxOptics Retail',
        engine: 'SQLite WASM',
        status: 'live',
        summary: '24 stores · 11 tables · 8,768 records · Synthetic luxury eyewear operations'
      },
      {
        id: 'luxoptics-systems',
        code: 'PRJ-02',
        name: 'LuxOptics Connected Retail',
        engine: 'Storefront + Operations HQ',
        status: 'active',
        summary: 'Customer storefront and internal operations dashboard reading the same 11-table LuxOptics seed database.'
      },
      {
        id: 'next-dataset',
        code: 'PRJ-03',
        name: 'PostgreSQL / Public Dataset',
        engine: 'PostgreSQL',
        status: 'queued',
        summary: 'Upcoming real-world messy dataset focusing on joins, aggregations, and window functions.'
      }
    ]
  },
  {
    id: 'powerbi',
    index: '02',
    label: 'Power BI',
    status: 'queued',
    tagline: 'Executive dashboards, DAX modeling & KPI storytelling',
    description:
      'Planned workspace for interactive Power BI semantic models, star-schema breakdowns, and DAX measure documentation built on top of LuxOptics and future operational datasets.',
    plannedDeliverables: [
      'Retail store performance & target variance dashboard',
      'Inventory vs. physical count reconciliation scorecard',
      'Refund & margin leakage breakdown with documented DAX measures'
    ]
  },
  {
    id: 'excel',
    index: '03',
    label: 'Excel',
    status: 'active',
    tagline: 'Beginner Excel foundations through operational analysis',
    description:
      'A complete beginner curriculum covering workbook fundamentals, formulas, references, core functions, logic, lookups, text and dates, Tables, filters, validation, PivotTables, charts, and Power Query, ending with a LuxOptics operations workbook.'
  },
  {
    id: 'servicenow',
    index: '04',
    label: 'ServiceNow',
    status: 'active',
    tagline: 'CSA Exam Mental-Map, daily recall flashcards & scenario drills',
    description:
      'Interactive CSA exam prep studio built around tool-selection constraints, Business Rule / ACL / Coalesce execution orders, exact All-menu navigation trails, all 6 January 2026 blueprint domains with PDI drills, classic exam traps, 18 active-recall flashcards, and 18 graded scenario questions.'
  },
  {
    id: 'python',
    index: '05',
    label: 'Python',
    status: 'queued',
    tagline: 'Data cleaning, validation scripts & exploratory notebooks',
    description:
      'Optional future track for pandas/DuckDB data validation pipelines, automated anomaly detection scripts, and reproducible exploratory analysis.',
    plannedDeliverables: [
      'Automated CSV-to-SQLite / PostgreSQL schema validation script',
      'Exploratory statistical checks for retail outliers & refunds'
    ]
  }
];
