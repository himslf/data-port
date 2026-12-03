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
        id: 'next-dataset',
        code: 'PRJ-02',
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
    status: 'queued',
    tagline: 'Financial modeling, Power Query & operational audit workbooks',
    description:
      'Planned showcase for clean Excel analytical workbooks: XLOOKUP / INDEX-MATCH reconciliation templates, PivotTable reporting layers, and Power Query ETL transformations.',
    plannedDeliverables: [
      'Store-level inventory variance & shrink audit template',
      'Automated supplier invoice aging & review tracker',
      'Executive summary sheet built from raw CSV exports'
    ]
  },
  {
    id: 'servicenow',
    index: '04',
    label: 'ServiceNow',
    status: 'queued',
    tagline: 'ITSM reporting, CMDB data hygiene & workflow analytics',
    description:
      'Planned bridge between data analytics and ServiceNow administration: incident SLA reporting, backlog trend analysis, CMDB data quality audits, and automated escalation triggers.',
    plannedDeliverables: [
      'Incident & SLA compliance performance analytics views',
      'CMDB discrepancy & orphan CI audit workflows',
      'Operational anomaly-to-ticket routing case study'
    ]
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
