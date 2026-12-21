# data.himslf.com

Interactive learning and analytics portfolio by **HIMSLF**.

## Active learning tracks

- **01 · ServiceNow** — Interactive CSA Exam Mental-Map & Prep Workbench aligned to the January 2026 official mainline blueprint: 10 look-alike tool boundary pairs, execution/evaluation sequences (Business Rules, ACLs, Import Set Coalesce, Update Sets, REQ → RITM → SCTASK), exact `All > ...` navigation trails & shortcuts, all 6 weighted exam domains with 5-minute PDI drills, 10 classic exam traps, 18 active-recall flashcards with local progress tracking, and an 18-question graded CSA scenario quiz.
- **02 · Excel** — Beginner curriculum covering workbook fundamentals, data types, formulas, cell references, essential functions, logic, lookups, text/date functions, Tables, sorting/filtering, conditional formatting, data validation, charts, PivotTables, Power Query, and a LuxOptics operations workbook capstone.
- **03 · SQL** — Interactive SQLite WASM workbench using the fictional LuxOptics retail dataset. Includes read queries, parameterized lessons, schema visualization, independent challenges, and a writable SQL lab.
- **04 · Power BI** — Reserved for a future dashboard and DAX track; intentionally unchanged.
- **05 · Python** — Reserved for a future track; intentionally unchanged.

## Writable SQL sandbox

The LuxOptics database is loaded into an isolated in-memory SQLite instance in each visitor's browser. Visitors can run \`SELECT\`, \`INSERT\`, \`UPDATE\`, \`DELETE\`, \`CREATE\`, \`ALTER\`, and \`DROP\` statements against their own session copy.

- Changes are not sent to a server and do not modify the repository's seed database.
- **Export DB** downloads the modified SQLite database so work can be retained.
- **Restore Seed** discards current in-browser changes and reloads the original \`LuxOptics.sqlite\`.
- Transaction-control commands and connection-level commands such as \`ATTACH\`, \`DETACH\`, \`VACUUM\`, and \`PRAGMA\` are reserved by the workbench.

## Architecture

- **Track registry:** \`src/data/modules.js\`
- **SQL progression:** \`src/data/luxoptics-queries.js\`
- **SQLite engine:** \`src/engine/sqlite-runner.js\`
- **Excel curriculum:** \`src/data/excel-curriculum.js\`
- **ServiceNow curriculum:** \`src/data/servicenow-curriculum.js\`
- **Schema map:** \`src/components/schema-constellation.js\`
- **Styles:** \`src/styles/main.css\`
- **Database:** \`assets/data/LuxOptics.sqlite\`
- **SQLite WASM runtime:** \`vendor/\`

## Local preview

Serve the repository root over HTTP (ES modules and the database asset require a local server):

\`\`\`bash
python3 -m http.server 8080
\`\`\`

Open \`http://localhost:8080\`.

## Dataset note

**LuxOptics** is a fictional luxury optical retailer. All stores, employees, transactions, and operational metrics are synthetic. Real eyewear brand names are included only to make the practice catalog realistic.

## CSA exam alignment

The ServiceNow section references the official [CSA Mainline Exam Blueprint](https://learning.servicenow.com/kb?id=kb_article_view&sysparm_article=KB0011554), updated January 2026. Always confirm the current blueprint and course material in ServiceNow University before sitting the exam. The curriculum is an independent study companion, not official ServiceNow training or a guarantee of exam success.
