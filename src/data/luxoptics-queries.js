/**
 * Curated LuxOptics SQL Progression — Stages 01 through 04 + Free Lab
 * Add new stages (Joins, Aggregations, CTEs, Window Functions) right here as skills grow.
 */
export const SQL_STAGES = [
  {
    id: 'foundations',
    code: '01',
    label: 'Foundations',
    subtitle: 'SELECT · FROM · WHERE'
  },
  {
    id: 'logic',
    code: '02',
    label: 'Logic',
    subtitle: 'AND · OR · NOT · ( )'
  },
  {
    id: 'patterns',
    code: '03',
    label: 'Patterns',
    subtitle: 'LIKE · IN · BETWEEN'
  },
  {
    id: 'challenges',
    code: '04',
    label: 'Challenges',
    subtitle: 'Independent Practice'
  },
  {
    id: 'challenges',
    code: '04',
    label: 'Challenges',
    subtitle: 'Independent Practice'
  },
  {
    id: 'writes',
    code: '05',
    label: 'Write Lab',
    subtitle: 'CREATE · INSERT · UPDATE · DELETE'
  },
  {
    id: 'playground',
    code: '∞',
    label: 'Free Lab',
    subtitle: 'Open SQLite Sandbox'
  }
];

export const LUXOPTICS_QUERIES = [
  // ================= STAGE 01: FOUNDATIONS =================
  {
    id: 'f-store-tiers',
    stage: 'foundations',
    code: '01.1',
    title: 'Store Footprint by Tier',
    question: 'Which LuxOptics locations operate under a specific retail tier?',
    note: 'Demonstrates targeted column selection paired with an exact string WHERE filter.',
    concepts: ['SELECT', 'FROM', 'WHERE'],
    controls: [
      {
        key: 'tier',
        label: 'store_tier',
        type: 'pills',
        options: ['Flagship', 'Premium', 'Standard'],
        defaultValue: 'Flagship'
      }
    ],
    buildSql: ({ tier }) => `SELECT
    store_id,
    store_name,
    city,
    state,
    store_tier,
    annual_sales_target
FROM stores
WHERE store_tier = '${tier}';`
  },
  {
    id: 'f-negative-inventory',
    stage: 'foundations',
    code: '01.2',
    title: 'Inventory Exception Check',
    question: 'Which store-SKU inventory rows show zero or negative system stock?',
    note: 'Negative system stock (< 0) flags a potential POS or receiving discrepancy worth investigating later.',
    concepts: ['WHERE', 'Comparison', 'Ops Audit'],
    controls: [
      {
        key: 'op',
        label: 'condition',
        type: 'pills',
        options: [
          { value: '< 0', label: '< 0 (Negative)' },
          { value: '= 0', label: '= 0 (Out of Stock)' },
          { value: '<= 2', label: '<= 2 (Low Stock)' }
        ],
        defaultValue: '< 0'
      }
    ],
    buildSql: ({ op }) => `SELECT
    inventory_id,
    store_id,
    product_id,
    system_qty_on_hand,
    reorder_point,
    last_count_date
FROM inventory
WHERE system_qty_on_hand ${op};`
  },
  {
    id: 'f-premium-frames',
    stage: 'foundations',
    code: '01.3',
    title: 'Premium Frame Price Floor',
    question: 'Which eyewear products are priced at or above a given luxury threshold?',
    note: 'Adjust the threshold slider to watch the WHERE comparison rewrite and execute live.',
    concepts: ['WHERE', '>=', 'Numeric Filter'],
    controls: [
      {
        key: 'minPrice',
        label: 'list_price >=',
        type: 'range',
        min: 250,
        max: 900,
        step: 50,
        prefix: '$',
        defaultValue: 600
      }
    ],
    buildSql: ({ minPrice }) => `SELECT
    product_id,
    sku,
    product_name,
    category,
    list_price
FROM products
WHERE list_price >= ${minPrice};`
  },
  {
    id: 'f-high-value-sales',
    stage: 'foundations',
    code: '01.4',
    title: 'High-Value Transactions',
    question: 'Which individual sales exceed a target recorded dollar total?',
    note: 'Tests numeric threshold filtering across 1,500 transaction headers.',
    concepts: ['WHERE', '>', 'Sales'],
    controls: [
      {
        key: 'minSale',
        label: 'recorded_total >',
        type: 'range',
        min: 500,
        max: 2000,
        step: 100,
        prefix: '$',
        defaultValue: 1000
      }
    ],
    buildSql: ({ minSale }) => `SELECT
    sale_id,
    store_id,
    sale_datetime,
    payment_method,
    recorded_total
FROM sales
WHERE recorded_total > ${minSale};`
  },
  {
    id: 'f-refund-queue',
    stage: 'foundations',
    code: '01.5',
    title: 'Refund Inspection Queue',
    question: 'Which returns were logged under a specific refund reason?',
    note: 'Isolates return categories for operational review without jumping to conclusions.',
    concepts: ['WHERE', 'Refunds'],
    controls: [
      {
        key: 'reason',
        label: 'refund_reason',
        type: 'pills',
        options: ['Order Error', 'Damaged Item', 'Duplicate Purchase', 'Fit Issue', 'Style Preference'],
        defaultValue: 'Order Error'
      }
    ],
    buildSql: ({ reason }) => `SELECT
    refund_id,
    sale_id,
    store_id,
    refund_date,
    refund_reason,
    refund_amount
FROM refunds
WHERE refund_reason = '${reason}';`
  },
  {
    id: 'f-supplier-invoices',
    stage: 'foundations',
    code: '01.6',
    title: 'Supplier Invoice Status',
    question: 'Which vendor invoices are currently Under Review, Open, or Paid?',
    note: 'Supports AP / vendor operations triage across supplier billing records.',
    concepts: ['WHERE', 'Finance'],
    controls: [
      {
        key: 'status',
        label: 'payment_status',
        type: 'pills',
        options: ['Under Review', 'Open', 'Paid'],
        defaultValue: 'Under Review'
      }
    ],
    buildSql: ({ status }) => `SELECT
    invoice_id,
    invoice_number,
    vendor_name,
    store_id,
    due_date,
    amount_billed,
    payment_status
FROM supplier_invoices
WHERE payment_status = '${status}';`
  },

  // ================= STAGE 02: LOGICAL OPERATORS =================
  {
    id: 'l-parentheses-trap',
    stage: 'logic',
    code: '02.1',
    title: 'Operator Precedence: AND vs. OR',
    question: 'How do parentheses prevent wrong results when combining store_id with multiple job titles?',
    note: 'SQL evaluates AND before OR. Toggle grouping below to see how omitting parentheses pulls Store Managers from every store instead of only Store 8 (Charlotte SouthPark).',
    concepts: ['AND', 'OR', '( ) Precedence'],
    controls: [
      {
        key: 'grouped',
        label: 'logic mode',
        type: 'pills',
        options: [
          { value: 'correct', label: 'With Parentheses (Correct)' },
          { value: 'bug', label: 'Without Parentheses (Precedence Bug)' }
        ],
        defaultValue: 'correct'
      }
    ],
    buildSql: ({ grouped }) =>
      grouped === 'correct'
        ? `SELECT
    first_name,
    last_name,
    job_title,
    store_id
FROM employees
WHERE store_id = 8
  AND (job_title = 'Licensed Optician' OR job_title = 'Store Manager');`
        : `-- Compare row count & store_id column against the grouped query:
SELECT
    first_name,
    last_name,
    job_title,
    store_id
FROM employees
WHERE store_id = 8 AND job_title = 'Licensed Optician'
   OR job_title = 'Store Manager';`
  },
  {
    id: 'l-category-price',
    stage: 'logic',
    code: '02.2',
    title: 'Category + Price Floor (AND)',
    question: 'Which products in a specific eyewear category sit above a target price?',
    note: 'Both conditions must evaluate true for a row to pass.',
    concepts: ['AND', 'Multi-Condition'],
    controls: [
      {
        key: 'category',
        label: 'category',
        type: 'pills',
        options: ['Sunglasses', 'Optical Frame', 'Blue Light Frame'],
        defaultValue: 'Sunglasses'
      },
      {
        key: 'minPrice',
        label: 'list_price >',
        type: 'range',
        min: 200,
        max: 800,
        step: 50,
        prefix: '$',
        defaultValue: 600
      }
    ],
    buildSql: ({ category, minPrice }) => `SELECT
    product_name,
    category,
    material,
    list_price
FROM products
WHERE category = '${category}'
  AND list_price > ${minPrice};`
  },
  {
    id: 'l-financing-high',
    stage: 'logic',
    code: '02.3',
    title: 'High-Ticket Payment Mix',
    question: 'Which transactions at or above $1,000 used Financing or Credit Card?',
    note: 'Combines a numeric threshold with grouped payment channels.',
    concepts: ['AND', 'OR', '( )'],
    controls: [
      {
        key: 'mode',
        label: 'payment filter',
        type: 'pills',
        options: [
          { value: 'both', label: 'Financing OR Credit Card' },
          { value: 'financing', label: 'Financing Only' },
          { value: 'cash', label: 'Cash OR Debit Card' }
        ],
        defaultValue: 'both'
      }
    ],
    buildSql: ({ mode }) => {
      if (mode === 'financing') {
        return `SELECT
    sale_id,
    store_id,
    payment_method,
    recorded_total
FROM sales
WHERE recorded_total >= 1000
  AND payment_method = 'Financing';`;
      }
      if (mode === 'cash') {
        return `SELECT
    sale_id,
    store_id,
    payment_method,
    recorded_total
FROM sales
WHERE recorded_total >= 1000
  AND (payment_method = 'Cash' OR payment_method = 'Debit Card');`;
      }
      return `SELECT
    sale_id,
    store_id,
    payment_method,
    recorded_total
FROM sales
WHERE recorded_total >= 1000
  AND (payment_method = 'Financing' OR payment_method = 'Credit Card');`;
    }
  },
  {
    id: 'l-exclude-not',
    stage: 'logic',
    code: '02.4',
    title: 'Exclusion with NOT & !=',
    question: 'Which stores operate outside New York and New Jersey?',
    note: 'Uses NOT(...) to cleanly exclude a grouped regional subset.',
    concepts: ['NOT', 'OR', 'Exclusion'],
    controls: [
      {
        key: 'exclude',
        label: 'exclude scope',
        type: 'pills',
        options: [
          { value: 'nynj', label: 'Outside NY & NJ' },
          { value: 'nonpremium', label: 'NOT Premium Tier' }
        ],
        defaultValue: 'nynj'
      }
    ],
    buildSql: ({ exclude }) =>
      exclude === 'nynj'
        ? `SELECT
    store_id,
    store_name,
    city,
    state,
    store_tier
FROM stores
WHERE NOT (state = 'NY' OR state = 'NJ');`
        : `SELECT
    store_id,
    store_name,
    city,
    state,
    store_tier
FROM stores
WHERE NOT (store_tier = 'Premium');`
  },

  // ================= STAGE 03: PATTERNS & RANGES =================
  {
    id: 'p-like-brand',
    stage: 'patterns',
    code: '03.1',
    title: 'Wildcard Pattern Matching (LIKE)',
    question: 'How do % and _ wildcards match brand names directly inside product_name?',
    note: '% matches zero or more characters; _ matches exactly one character (e.g., Pr_da%).',
    concepts: ['LIKE', '% Wildcard', '_ Wildcard'],
    controls: [
      {
        key: 'pattern',
        label: 'LIKE pattern',
        type: 'pills',
        options: [
          { value: 'Prada%', label: "'Prada%'" },
          { value: 'Pr_da%', label: "'Pr_da%'" },
          { value: '%Dior%', label: "'%Dior%'" },
          { value: '%Tiffany%', label: "'%Tiffany%'" }
        ],
        defaultValue: 'Prada%'
      }
    ],
    buildSql: ({ pattern }) => `SELECT
    product_id,
    product_name,
    category,
    list_price
FROM products
WHERE product_name LIKE '${pattern}';`
  },
  {
    id: 'p-in-states',
    stage: 'patterns',
    code: '03.2',
    title: 'Set Membership (IN / NOT IN)',
    question: 'Which stores belong to a targeted regional state list?',
    note: 'IN(...) replaces repetitive OR chains on the same column with clean, scannable SQL.',
    concepts: ['IN', 'NOT IN'],
    controls: [
      {
        key: 'regionSet',
        label: 'state list',
        type: 'pills',
        options: [
          { value: 'se', label: "IN ('NC', 'GA', 'FL')" },
          { value: 'east', label: "IN ('NC', 'NY', 'GA')" },
          { value: 'notnynj', label: "NOT IN ('NY', 'NJ')" }
        ],
        defaultValue: 'se'
      }
    ],
    buildSql: ({ regionSet }) => {
      if (regionSet === 'notnynj') {
        return `SELECT
    store_id,
    store_name,
    city,
    state,
    annual_sales_target
FROM stores
WHERE state NOT IN ('NY', 'NJ');`;
      }
      const list = regionSet === 'se' ? "('NC', 'GA', 'FL')" : "('NC', 'NY', 'GA')";
      return `SELECT
    store_id,
    store_name,
    city,
    state,
    annual_sales_target
FROM stores
WHERE state IN ${list};`;
    }
  },
  {
    id: 'p-between-price',
    stage: 'patterns',
    code: '03.3',
    title: 'Inclusive Ranges (BETWEEN)',
    question: 'Which eyewear SKUs fall within a mid-luxury price band?',
    note: 'BETWEEN is inclusive on both endpoints (equivalent to >= low AND <= high).',
    concepts: ['BETWEEN', 'Inclusive Range'],
    controls: [
      {
        key: 'band',
        label: 'price band',
        type: 'pills',
        options: [
          { value: '350-500', label: '$350 – $500' },
          { value: '500-700', label: '$500 – $700' },
          { value: '700-950', label: '$700 – $950' }
        ],
        defaultValue: '500-700'
      }
    ],
    buildSql: ({ band }) => {
      const [low, high] = band.split('-');
      return `SELECT
    product_id,
    product_name,
    category,
    list_price
FROM products
WHERE list_price BETWEEN ${low} AND ${high};`;
    }
  },
  {
    id: 'p-combined-in-between',
    stage: 'patterns',
    code: '03.4',
    title: 'Combining IN + BETWEEN',
    question: 'Which Southeast stores carry annual sales targets between $3M and $9M?',
    note: 'annual_sales_target is a planning benchmark, not actual realized revenue.',
    concepts: ['IN', 'BETWEEN', 'AND'],
    controls: [],
    buildSql: () => `SELECT
    store_id,
    store_name,
    city,
    state,
    store_tier,
    annual_sales_target
FROM stores
WHERE state IN ('NC', 'GA', 'FL')
  AND annual_sales_target BETWEEN 3000000 AND 9000000;`
  },

  // ================= STAGE 04: INDEPENDENT CHALLENGES =================
  {
    id: 'c-task-04',
    stage: 'challenges',
    code: '04.1',
    title: 'Challenge: Zero-Stock Operations Check',
    question: 'Operations wants all inventory entries with zero units on hand.',
    note: 'Open practice prompt from 04_practice_challenges_no_answers.sql. Inspect the sample below, then add your WHERE filter and press ⌘↵.',
    concepts: ['Practice', 'SELECT', 'WHERE'],
    controls: [],
    buildSql: () => `-- TASK 04 | Operations wants inventory entries with zero units.
-- Columns: inventory_id, store_id, product_id, system_qty_on_hand
-- Replace the preview below with your own WHERE filter:

SELECT
    inventory_id,
    store_id,
    product_id,
    system_qty_on_hand
FROM inventory
LIMIT 10;`
  },
  {
    id: 'c-task-08',
    stage: 'challenges',
    code: '04.2',
    title: 'Challenge: California Tier Filter',
    question: 'Find stores in California that are either Flagship OR Premium.',
    note: 'Open practice prompt. Watch operator precedence when combining AND with OR.',
    concepts: ['Practice', 'AND', 'OR', '( )'],
    controls: [],
    buildSql: () => `-- TASK 08 | Find stores in California that are Flagship OR Premium.
-- Columns: store_id, store_name, city, state, store_tier
-- Add your WHERE clause with proper parentheses and run (⌘↵):

SELECT
    store_id,
    store_name,
    city,
    state,
    store_tier
FROM stores
LIMIT 10;`
  },
  {
    id: 'c-task-12',
    stage: 'challenges',
    code: '04.3',
    title: 'Challenge: Combined Range + Exclusion',
    question: 'Find frames priced $500–$650 inclusive that are NOT Blue Light Frames.',
    note: 'Open practice prompt. Combine BETWEEN with NOT or != against the products table.',
    concepts: ['Practice', 'BETWEEN', 'NOT'],
    controls: [],
    buildSql: () => `-- TASK 12 | Frames costing $500–$650 inclusive, excluding Blue Light Frame.
-- Columns: product_id, product_name, category, list_price
-- Write your BETWEEN + exclusion filter below and press ⌘↵:

SELECT
    product_id,
    product_name,
    category,
    list_price
FROM products
LIMIT 10;`
  },

  // ================= STAGE 05: WRITABLE SANDBOX =================
  {
    id: 'w-create-table',
    stage: 'writes',
    code: '05.1',
    title: 'Create Your Scratch Table',
    question: 'Create a personal table without changing the original LuxOptics tables.',
    note: 'This is a real CREATE TABLE statement. It changes only your in-browser database copy. Restore Seed returns to the original dataset.',
    concepts: ['CREATE TABLE', 'PRIMARY KEY', 'DEFAULT'],
    controls: [],
    buildSql: () => `CREATE TABLE IF NOT EXISTS analyst_sandbox (
    note_id INTEGER PRIMARY KEY,
    task_name TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Open',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);`
  },
  {
    id: 'w-insert',
    stage: 'writes',
    code: '05.2',
    title: 'Insert Practice Records',
    question: 'Add three records to the table you created in 05.1.',
    note: 'INSERT adds rows. OR IGNORE makes this example safe to rerun because note_id is a primary key.',
    concepts: ['INSERT', 'VALUES', 'OR IGNORE'],
    controls: [],
    buildSql: () => `INSERT OR IGNORE INTO analyst_sandbox (note_id, task_name, status)
VALUES
    (1, 'Review negative inventory', 'Open'),
    (2, 'Reconcile supplier invoice', 'In Progress'),
    (3, 'Check refund exception', 'Open');`
  },
  {
    id: 'w-select',
    stage: 'writes',
    code: '05.3',
    title: 'Read Back Your Records',
    question: 'Use SELECT to inspect the rows you just inserted.',
    note: 'A write statement changes data; SELECT reads it. Your edits remain available until you restore the seed database or reload the page.',
    concepts: ['SELECT', 'ORDER BY'],
    controls: [],
    buildSql: () => `SELECT
    note_id,
    task_name,
    status,
    created_at
FROM analyst_sandbox
ORDER BY note_id;`
  },
  {
    id: 'w-update',
    stage: 'writes',
    code: '05.4',
    title: 'Update a Record',
    question: 'Change the status of the supplier invoice task.',
    note: 'UPDATE changes existing rows. Always inspect the WHERE clause before running an update; without WHERE, every row may be changed.',
    concepts: ['UPDATE', 'SET', 'WHERE'],
    controls: [],
    buildSql: () => `UPDATE analyst_sandbox
SET status = 'Complete'
WHERE note_id = 2;

SELECT *
FROM analyst_sandbox
ORDER BY note_id;`
  },
  {
    id: 'w-delete',
    stage: 'writes',
    code: '05.5',
    title: 'Delete One Practice Record',
    question: 'Remove only the refund-exception practice task.',
    note: 'DELETE removes matching rows. The WHERE clause is essential. This example targets only note_id 3 in your scratch table.',
    concepts: ['DELETE', 'WHERE'],
    controls: [],
    buildSql: () => `DELETE FROM analyst_sandbox
WHERE note_id = 3;

SELECT *
FROM analyst_sandbox
ORDER BY note_id;`
  },
  {
    id: 'w-copy',
    stage: 'writes',
    code: '05.6',
    title: 'Create a Working Copy of a Table',
    question: 'Create a separate table containing a filtered set of products.',
    note: 'CREATE TABLE AS SELECT materializes a new table from a query result. It does not preserve every original constraint or index.',
    concepts: ['CREATE TABLE AS', 'SELECT', 'WHERE'],
    controls: [],
    buildSql: () => `CREATE TABLE IF NOT EXISTS premium_product_review AS
SELECT
    product_id,
    product_name,
    category,
    list_price
FROM products
WHERE list_price >= 700;

SELECT *
FROM premium_product_review
LIMIT 25;`
  },

  // ================= FREE LAB =================
  {
    id: 'lab-sandbox',
    stage: 'playground',
    code: '∞',
    title: 'Open SQLite Sandbox',
    question: 'Query and modify your isolated in-browser database. SQL writes are allowed; restore the seed to start over.',
    note: 'Click any table node in the Schema Constellation below to inspect columns or drop a quick preview query into this editor.',
    concepts: ['Full SQLite', 'Writable Sandbox', 'Live WASM'],
    controls: [],
    buildSql: () => `-- Open Sandbox | Read and write your isolated LuxOptics database copy
-- Tip: Click any node in the Schema Constellation below to inspect its columns.

SELECT
    store_id,
    store_name,
    city,
    state,
    store_tier,
    annual_sales_target
FROM stores
LIMIT 12;`
  }
];
