/**
 * Excel Foundations curriculum — beginner through confident first operational workbook.
 * All examples use fictional LuxOptics data. Formulas use English function names and comma separators.
 */
export const EXCEL_CURRICULUM = {
  eyebrow: 'MODULE 03 · EXCEL FOUNDATIONS',
  title: 'Excel, from first cell to useful analysis',
  intro: 'A complete beginner pathway for learning the spreadsheet skills used in operations, reporting, reconciliation, and entry-level analysis. Work through the lessons in order, then complete the LuxOptics workbook build.',
  stats: [
    ['13', 'learning units'],
    ['40+', 'core functions & tools'],
    ['1', 'capstone workbook']
  ],
  sections: [
    {
      title: '01 · Understand the workbook',
      level: 'Start here',
      body: 'Excel is a grid-based spreadsheet application. A workbook is the file; a worksheet is one tab inside it; a cell is one intersection of a row and column. Columns use letters, rows use numbers, and a cell address combines both (B4). A range is a group of cells (A2:D20).',
      bullets: ['Workbook → file that can contain multiple worksheets.', 'Worksheet → one sheet/tab inside the workbook.', 'Cell → one location, such as C7.', 'Range → a block, such as A1:F100.', 'Formula bar → view or edit the selected cell contents.', 'Name Box → jump to a cell or named range.', 'Ribbon → commands grouped into tabs such as Home, Insert, Data, and Formulas.'],
      example: 'A1 = Store ID · B1 = Store Name · C1 = State\nA2 = 101 · B2 = Charlotte SouthPark · C2 = NC',
      tip: 'Think of a worksheet as a table laid out on graph paper. The address is the cell’s street address.'
    },
    {
      title: '02 · Data types and clean entry',
      level: 'Start here',
      body: 'A cell can contain text, a number, a date/time, a logical value (TRUE/FALSE), or a formula. Formatting changes how a value is displayed; it does not necessarily change the underlying value.',
      bullets: ['Text: store names, SKUs, invoice numbers. Preserve leading zeros when IDs are identifiers.', 'Numbers: quantities, prices, percentages, targets.', 'Dates: real date serial values formatted as dates; avoid inconsistent text dates.', 'Blank is not the same as zero. A blank can mean missing or not applicable.', 'Use one header row, one record per row, one field per column; avoid merged cells in source data.', 'Keep units consistent: do not mix dollars and cents or dates and text in one column.'],
      example: 'Good source layout:\nstore_id | store_name | state | annual_target\n101      | SouthPark  | NC    | 4500000',
      tip: 'A column should contain one kind of information. This makes sorting, filtering, formulas, PivotTables, and Power Query much more reliable.'
    },
    {
      title: '03 · Formulas and operators',
      level: 'Core skill',
      body: 'Every Excel formula begins with =. Formulas calculate using cell references, constants, functions, and operators. Arithmetic operators are +, -, *, /, and ^. Comparison operators include =, >, <, >=, <=, and <> (not equal). Use parentheses to make calculation order explicit.',
      bullets: ['=B2*C2 multiplies quantity by unit price.', '=D2-E2 calculates a difference.', '=IF(B2<0,"Review","OK") returns a label based on a condition.', 'The normal order of operations applies; parentheses override it.', 'A formula is different from a displayed value: changing an input can recalculate the result.'],
      example: 'A2 = 12   (units)\nB2 = 450  (unit price)\nC2 = A2*B2   → 5400',
      tip: 'Build formulas from small pieces. Click a cell reference while typing instead of manually retyping its address.'
    },
    {
      title: '04 · Relative, absolute, and mixed references',
      level: 'Core skill',
      body: 'References behave differently when a formula is copied. Relative references move with the formula; absolute references stay fixed; mixed references lock only the row or column.',
      bullets: ['A1 — relative column and row.', '$A$1 — absolute column and row.', '$A1 — absolute column, relative row.', 'A$1 — relative column, absolute row.', 'F4 (or the platform equivalent) cycles reference locking while editing a formula.'],
      example: 'Tax rate in F1; line total before tax in D2.\n=D2*$F$1\nCopy down: D3*$F$1, D4*$F$1 … the tax-rate cell stays fixed.',
      tip: 'If a formula works in one row but breaks when copied, inspect its references before rewriting the calculation.'
    },
    {
      title: '05 · Essential math and summary functions',
      level: 'Core skill',
      body: 'These are the first functions to become fluent with. Function names are followed by parentheses; arguments go inside.',
      bullets: ['SUM(range) — adds values: =SUM(D2:D100).', 'AVERAGE(range) — arithmetic mean: =AVERAGE(D2:D100).', 'MIN(range) / MAX(range) — smallest / largest value.', 'COUNT(range) — counts numeric cells; COUNTA(range) — counts non-empty cells.', 'COUNTBLANK(range) — counts empty cells.', 'ROUND(number,digits) — rounds to a chosen number of decimal places.', 'SUBTOTAL(function_num,range) — calculates a summary that can respond to filtered lists.'],
      example: '=SUM(E2:E25)\n=AVERAGE(E2:E25)\n=COUNT(A2:A100)\n=ROUND(AVERAGE(E2:E25),2)',
      tip: 'COUNT does not count text. COUNTA counts non-empty cells, including text. This distinction appears frequently in real-world data checks.'
    },
    {
      title: '06 · Logical functions and conditional summaries',
      level: 'Core skill',
      body: 'Logical functions let a workbook make decisions and summarize records that meet conditions.',
      bullets: ['IF(test, value_if_true, value_if_false) — one decision.', 'IFS(test1,result1,test2,result2,…) — multiple ordered tests.', 'AND(test1,test2,…) — TRUE only when every test is TRUE.', 'OR(test1,test2,…) — TRUE when at least one test is TRUE.', 'IFERROR(value, value_if_error) — handles formula errors; do not use it to hide errors without understanding them.', 'SUMIF / SUMIFS — sum values meeting one / multiple criteria.', 'COUNTIF / COUNTIFS — count matching records.', 'AVERAGEIF / AVERAGEIFS — average matching records.'],
      example: '=IF(D2<0,"Investigate","No variance")\n=COUNTIFS(B:B,"Charlotte",C:C,"Open")\n=SUMIFS(E:E,B:B,"Charlotte",C:C,"Open")',
      tip: 'Use SUMIFS/COUNTIFS for questions like “How many open invoices belong to Charlotte?” without manually filtering and counting.'
    },
    {
      title: '07 · Lookup and reference functions',
      level: 'Core skill',
      body: 'Lookups retrieve a value from another table based on a matching key. A stable unique identifier (such as store_id or product_id) is usually safer than matching on a name.',
      bullets: ['XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found]) — modern flexible lookup.', 'VLOOKUP(value, table, column_index, FALSE) — older vertical lookup; exact match is important.', 'INDEX(return_range, row_num) + MATCH(value, lookup_range, 0) — flexible traditional pattern.', 'MATCH returns a position; INDEX returns the value at a position.', 'Exact matching avoids approximate-match surprises for IDs and codes.', 'Check for duplicate keys: a lookup can return one match even when the source key is not unique.'],
      example: 'A2 contains a product_id; Products!A:A contains IDs; Products!C:C contains product names.\n=XLOOKUP(A2,Products!A:A,Products!C:C,"Not found")',
      tip: 'If a lookup returns the wrong record, check key uniqueness, extra spaces, number-vs-text mismatches, and exact-match behavior.'
    },
    {
      title: '08 · Text, dates, and cleaning functions',
      level: 'Core skill',
      body: 'Imported data often contains inconsistent spacing, mixed casing, or date values that need standardization before analysis.',
      bullets: ['TRIM(text) removes excess ordinary spaces.', 'CLEAN(text) removes many non-printing characters.', 'UPPER / LOWER / PROPER change letter case.', 'LEFT / RIGHT / MID extract characters.', 'LEN counts characters; FIND / SEARCH locate text.', 'TEXT(value, format) creates formatted text; use carefully because the result is text.', 'DATE(year,month,day), YEAR, MONTH, DAY, TODAY, EOMONTH support date work.', 'CONCAT / TEXTJOIN combine text; use a delimiter deliberately.'],
      example: '=TRIM(CLEAN(A2))\n=UPPER(TRIM(B2))\n=TEXT(C2,"yyyy-mm")\n=EOMONTH(C2,0)',
      tip: 'Do not convert dates to text just to make them look right. Keep true date values for sorting, filtering, and date arithmetic.'
    },
    {
      title: '09 · Sort, filter, and Excel Tables',
      level: 'Core skill',
      body: 'Convert clean source ranges into Excel Tables (Insert → Table or Ctrl/Cmd+T). Tables expand as records are added and provide structured references, filter buttons, and consistent formatting.',
      bullets: ['Sort one or multiple columns; understand ascending/descending order.', 'Filter by text, number, date, color, or custom conditions.', 'Clear filters before concluding that records are missing.', 'Give each table a meaningful name, such as tblInvoices.', 'Structured reference example: =SUM(tblSales[Line Total]).', 'Avoid blank rows/columns inside a source table.', 'Freeze Panes to keep headers visible while scrolling.'],
      example: 'Instead of =SUM(E2:E1501), a table formula can use:\n=SUM(tblSales[recorded_total])',
      tip: 'A formatted range is not automatically an Excel Table. Use Insert → Table and confirm “My table has headers.”'
    },
    {
      title: '10 · Conditional formatting and data validation',
      level: 'Build control',
      body: 'Conditional Formatting highlights values based on rules. Data Validation controls what users can enter.',
      bullets: ['Highlight duplicates to find repeated IDs or invoice numbers.', 'Use color scales for magnitude, but do not confuse color with a conclusion.', 'Use formula-based rules for exceptions, such as negative variance.', 'Data Validation can create dropdown lists, numeric limits, date limits, and input messages.', 'Protect formula cells and clearly distinguish editable input cells from calculated outputs.', 'Use validation as a guardrail, not as a substitute for checking imported data.'],
      example: 'Example validation: payment_status must be one of Open, Paid, Under Review.\nExample conditional rule: variance < 0 → highlight for review.',
      tip: 'A dropdown reduces inconsistent manual labels such as “Paid”, “paid”, “PAID”, and “Piad”.'
    },
    {
      title: '11 · Charts and PivotTables',
      level: 'Build control',
      body: 'Charts communicate a selected comparison; PivotTables summarize large lists without writing formulas for every grouping.',
      bullets: ['Column/bar charts compare categories.', 'Line charts show trends over time.', 'Scatter charts show relationships between two numeric variables.', 'Pie charts are usually poor for many categories or close values.', 'PivotTable areas: Filters, Rows, Columns, Values.', 'Change Value Field Settings: Sum, Count, Average, Min, Max.', 'Refresh a PivotTable after source data changes.', 'Group date fields by month, quarter, or year where supported.', 'Add slicers for clickable filtering.'],
      example: 'Question: Which store has the highest invoice total?\nRows → store_name\nValues → amount_billed (Sum)\nSort largest to smallest; add a bar chart.',
      tip: 'A PivotTable is a summary, not the underlying source. Keep the raw-data table intact and refresh summaries after changes.'
    },
    {
      title: '12 · Importing and Power Query basics',
      level: 'Build control',
      body: 'Power Query is Excel’s data import and transformation tool. It lets you repeat cleaning steps rather than manually redoing them each month.',
      bullets: ['Get Data imports from CSV, workbook, folder, database, and other sources (availability varies by Excel version).', 'Power Query Editor shows a preview and an Applied Steps list.', 'Common transformations: promote headers, change data types, trim/clean text, split columns, replace values, remove duplicates, filter rows, merge queries, append queries.', 'Merge joins two tables side-by-side using matching keys; Append stacks rows.', 'Close & Load sends the result to a worksheet or data model.', 'Refresh reruns the transformation steps against updated source data.'],
      example: 'Monthly invoice CSVs → Get Data → From Folder → combine → set data types → trim vendor names → load to tblInvoices.',
      tip: 'Power Query is repeatable ETL: Extract, Transform, Load. It is not the same thing as a worksheet formula.'
    },
    {
      title: '13 · Capstone: LuxOptics operations workbook',
      level: 'Apply it',
      body: 'Build a workbook that a store operations analyst could actually use. Keep source data, calculations, and reporting separate.',
      bullets: ['01 · Import stores, inventory, physical_counts, supplier_invoices, and products as separate source tables.', '02 · Confirm headers, data types, unique keys, blanks, duplicates, and row counts.', '03 · Add a reconciliation sheet: store_id + product_id, system quantity, counted quantity, variance.', '04 · Calculate variance = physical_count − system_qty_on_hand.', '05 · Add a status using IF: Match, Shortage, or Overage.', '06 · Use XLOOKUP to bring in store names and product descriptions.', '07 · Use SUMIFS / COUNTIFS to summarize shortages by store and category.', '08 · Build a PivotTable and a chart for the largest variances.', '09 · Add data validation to review status and conditional formatting to flag exceptions.', '10 · Write a short conclusion separating observed facts from possible explanations.'],
      example: 'Variance: =[@counted_qty]-[@system_qty_on_hand]\nStatus: =IF([@variance]=0,"Match",IF([@variance]<0,"Shortage","Overage"))',
      tip: 'A good analyst does not merely make a colorful spreadsheet. The workbook should be traceable, refreshable, understandable, and difficult to misuse.'
    }
    ,
    {
      title: '14 · Formula errors, auditing, named ranges, and file hygiene',
      level: 'Finish the foundations',
      body: 'A useful beginner knows how to diagnose a workbook, not just write formulas. Learn to recognize common errors, trace dependencies, protect the right cells, and save in a format that preserves the work.',
      bullets: [
        '#N/A usually means a lookup did not find a match; check key values, exact-match settings, spaces, and data types.',
        '#VALUE! often means a formula received an incompatible value or argument.',
        '#REF! means a formula refers to a cell or range that is no longer valid.',
        '#DIV/0! means a calculation attempted to divide by zero or a blank denominator.',
        '#NAME? often means Excel does not recognize a function or named range; check spelling and version support.',
        '#SPILL! means a dynamic-array formula cannot place its results because cells in the spill range are blocked.',
        'Use Trace Precedents / Trace Dependents and Evaluate Formula to inspect calculation paths.',
        'Named ranges give important cells readable names, such as Tax_Rate or Annual_Target. Keep names descriptive and scoped deliberately.',
        'Protect worksheet structure or formula cells when appropriate, but remember worksheet protection is not strong data security.',
        'Common formats: .xlsx (standard workbook), .xlsm (macro-enabled), .csv (plain-text single-table export; loses formulas, formatting, and extra sheets), .txt (text data), .pdf (fixed-layout sharing).',
        'Save source data separately from derived analysis. Keep dated versions or use a controlled shared location when a workbook is business-critical.',
        'Modern Excel versions support dynamic arrays such as FILTER, SORT, and UNIQUE. Their availability depends on the Excel version; spilled results need clear cells below/right of the formula.'
      ],
      example: '=FILTER(tblInvoices, tblInvoices[Payment Status]="Open")\n=SORT(UNIQUE(tblSales[Store]))\nUse Formulas → Trace Precedents to see which cells feed a selected result.',
      tip: 'A CSV is not an Excel workbook. Exporting to CSV keeps one flat data table, not multiple worksheets, formulas, formatting, PivotTables, or charts.'
    }
  ],
  glossary: [
    ['Cell reference', 'The address of a cell, such as B7.'],
    ['Range', 'A group of cells, such as A2:D50.'],
    ['Formula', 'An expression beginning with = that calculates a result.'],
    ['Function', 'A named built-in calculation, such as SUM or XLOOKUP.'],
    ['Relative reference', 'A reference that adjusts when copied.'],
    ['Absolute reference', 'A reference locked with $, such as $A$1.'],
    ['Criteria', 'A condition used to include or exclude records.'],
    ['PivotTable', 'An interactive summary of source records.'],
    ['Power Query', 'A repeatable tool for importing and transforming data.'],
    ['Data validation', 'Rules that constrain or guide cell input.'],
    ['Structured reference', 'A table-column reference such as tblSales[Amount].'],
    ['ETL', 'Extract, Transform, Load.']
  ],
  practice: [
    {
      q: 'You need the total of values in E2 through E40. Which formula is correct?',
      options: ['=COUNT(E2:E40)', '=SUM(E2:E40)', '=TOTAL(E2:E40)', '=ADD(E2:E40)'],
      answer: 1,
      why: 'SUM adds numeric values. COUNT only counts numeric cells.'
    },
    {
      q: 'A tax rate is stored in F1. You copy a formula down 200 rows. Which reference keeps the rate fixed?',
      options: ['F1', '$F$1', 'F$2', '$F2'],
      answer: 1,
      why: '$F$1 locks both the column and row.'
    },
    {
      q: 'Which function is designed to return a matching value from another range using a lookup key?',
      options: ['COUNTIF', 'XLOOKUP', 'ROUND', 'SUBTOTAL'],
      answer: 1,
      why: 'XLOOKUP searches a lookup array and returns a corresponding value from a return array.'
    },
    {
      q: 'You need a repeatable monthly process to combine CSV files and clean columns. Which tool is the best fit?',
      options: ['Conditional Formatting', 'WordArt', 'Power Query', 'Freeze Panes'],
      answer: 2,
      why: 'Power Query records transformation steps and can refresh them against updated files.'
    },
    {
      q: 'A PivotTable does not reflect newly added source rows. What should you usually do?',
      options: ['Refresh the PivotTable', 'Convert the PivotTable to a picture', 'Delete the source data', 'Change the font'],
      answer: 0,
      why: 'PivotTables need to refresh to recalculate from changed source data. Excel Tables can make expanding source ranges easier.'
    }
  ]
};
