# data.himslf.com

Interactive Data & SQL Analytics Portfolio by **HIMSLF**.

## Architecture
- **Modular Track Shell** (`src/data/modules.js`): Launches with **01 // SQL** active and built-in slots for **Power BI**, **Excel**, **ServiceNow**, and **Python**.
- **Client-Side SQLite WASM Engine** (`vendor/sql-wasm.js` + `assets/data/LuxOptics.sqlite`): Executes real read-only SQL queries directly in the browser with sub-millisecond latency and zero backend infrastructure.
- **Interactive Schema Constellation** (`src/components/schema-constellation.js`): Live 11-table relational map that highlights tables referenced by the active query and previews live table rows on click.
- **Calm Tactical Design System**: Shares visual DNA with `himslf.com` across three selectable themes (`Acid`, `Ultraviolet`, `Paper`), paired with a subtle toggleable optical reticle cursor that gracefully steps aside inside text editors and data tables.

## Local Preview
```bash
python3 -m http.server 8080
```
Open `http://localhost:8080`.

## Dataset Note
**LuxOptics** is a fictional luxury optical retail dataset created strictly for SQL and analytics portfolio work. Real eyewear brand names appear for realism, while all stores, employees, transactions, and operational metrics are synthetic.
