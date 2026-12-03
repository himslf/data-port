/**
 * LuxOptics 11-Table Schema Metadata & Constellation Layout
 * Coordinates sit in a 920 x 360 SVG viewBox for clean, balanced spacing.
 */
export const LUXOPTICS_SCHEMA = {
  company_profile: {
    name: 'company_profile',
    group: 'Organization',
    rows: 1,
    x: 110,
    y: 66,
    pk: null,
    summary: 'Single-row corporate overview, founding date, HQ, and positioning.',
    columns: [
      { name: 'company_name', type: 'TEXT' },
      { name: 'founded_date', type: 'TEXT' },
      { name: 'hq_city', type: 'TEXT' },
      { name: 'hq_state', type: 'TEXT' },
      { name: 'business_model', type: 'TEXT' },
      { name: 'footprint_note', type: 'TEXT' },
      { name: 'positioning', type: 'TEXT' },
      { name: 'notes', type: 'TEXT' }
    ]
  },
  stores: {
    name: 'stores',
    group: 'Organization',
    rows: 24,
    x: 290,
    y: 170,
    pk: 'store_id',
    summary: '24 luxury retail locations with tier, footprint, region, and annual sales targets.',
    columns: [
      { name: 'store_id', type: 'INTEGER', key: 'PK' },
      { name: 'store_name', type: 'TEXT' },
      { name: 'neighborhood', type: 'TEXT' },
      { name: 'city', type: 'TEXT' },
      { name: 'state', type: 'TEXT' },
      { name: 'region', type: 'TEXT' },
      { name: 'open_date', type: 'TEXT' },
      { name: 'store_tier', type: 'TEXT' },
      { name: 'square_footage', type: 'INTEGER' },
      { name: 'annual_sales_target', type: 'INTEGER' },
      { name: 'active_flag', type: 'INTEGER' }
    ]
  },
  employees: {
    name: 'employees',
    group: 'Organization',
    rows: 169,
    x: 110,
    y: 230,
    pk: 'employee_id',
    summary: 'Store associates, licensed opticians, and managers linked to stores.',
    columns: [
      { name: 'employee_id', type: 'INTEGER', key: 'PK' },
      { name: 'first_name', type: 'TEXT' },
      { name: 'last_name', type: 'TEXT' },
      { name: 'job_title', type: 'TEXT' },
      { name: 'department', type: 'TEXT' },
      { name: 'hire_date', type: 'TEXT' },
      { name: 'store_id', type: 'INTEGER', key: 'FK → stores' },
      { name: 'employment_status', type: 'TEXT' },
      { name: 'base_salary', type: 'INTEGER' },
      { name: 'commission_eligible', type: 'INTEGER' },
      { name: 'manager_id', type: 'INTEGER', key: 'FK → employees' }
    ]
  },
  supplier_invoices: {
    name: 'supplier_invoices',
    group: 'Operations',
    rows: 30,
    x: 245,
    y: 316,
    pk: 'invoice_id',
    summary: 'Distributor billing records, due dates, and payment review status by store.',
    columns: [
      { name: 'invoice_id', type: 'INTEGER', key: 'PK' },
      { name: 'vendor_name', type: 'TEXT' },
      { name: 'store_id', type: 'INTEGER', key: 'FK → stores' },
      { name: 'invoice_number', type: 'TEXT' },
      { name: 'invoice_date', type: 'TEXT' },
      { name: 'due_date', type: 'TEXT' },
      { name: 'amount_billed', type: 'REAL' },
      { name: 'payment_status', type: 'TEXT' }
    ]
  },
  inventory: {
    name: 'inventory',
    group: 'Stock',
    rows: 1919,
    x: 525,
    y: 72,
    pk: 'inventory_id',
    summary: 'System-recorded stock on hand and reorder points by store and product.',
    columns: [
      { name: 'inventory_id', type: 'INTEGER', key: 'PK' },
      { name: 'store_id', type: 'INTEGER', key: 'FK → stores' },
      { name: 'product_id', type: 'INTEGER', key: 'FK → products' },
      { name: 'system_qty_on_hand', type: 'INTEGER' },
      { name: 'reorder_point', type: 'INTEGER' },
      { name: 'last_count_date', type: 'TEXT' }
    ]
  },
  physical_counts: {
    name: 'physical_counts',
    group: 'Stock',
    rows: 1919,
    x: 745,
    y: 72,
    pk: 'count_id',
    summary: 'Physical cycle-count quantities paired against system inventory records.',
    columns: [
      { name: 'count_id', type: 'INTEGER', key: 'PK' },
      { name: 'store_id', type: 'INTEGER', key: 'FK → stores' },
      { name: 'product_id', type: 'INTEGER', key: 'FK → products' },
      { name: 'physical_qty_counted', type: 'INTEGER' },
      { name: 'count_date', type: 'TEXT' },
      { name: 'count_cycle', type: 'TEXT' }
    ]
  },
  products: {
    name: 'products',
    group: 'Catalog',
    rows: 200,
    x: 640,
    y: 185,
    pk: 'product_id',
    summary: '200 luxury optical, sunglasses, and blue-light SKUs with list price and unit cost.',
    columns: [
      { name: 'product_id', type: 'INTEGER', key: 'PK' },
      { name: 'brand_id', type: 'INTEGER', key: 'FK → brands' },
      { name: 'sku', type: 'TEXT' },
      { name: 'product_name', type: 'TEXT' },
      { name: 'category', type: 'TEXT' },
      { name: 'frame_shape', type: 'TEXT' },
      { name: 'material', type: 'TEXT' },
      { name: 'gender_target', type: 'TEXT' },
      { name: 'list_price', type: 'REAL' },
      { name: 'unit_cost', type: 'REAL' },
      { name: 'active_flag', type: 'INTEGER' }
    ]
  },
  brands: {
    name: 'brands',
    group: 'Catalog',
    rows: 25,
    x: 830,
    y: 185,
    pk: 'brand_id',
    summary: '25 real-world luxury & premium eyewear houses represented in the catalog.',
    columns: [
      { name: 'brand_id', type: 'INTEGER', key: 'PK' },
      { name: 'brand_name', type: 'TEXT' },
      { name: 'positioning', type: 'TEXT' },
      { name: 'active_flag', type: 'INTEGER' }
    ]
  },
  sales: {
    name: 'sales',
    group: 'Transactions',
    rows: 1500,
    x: 470,
    y: 295,
    pk: 'sale_id',
    summary: '1,500 transaction headers capturing store, associate, payment method, and totals.',
    columns: [
      { name: 'sale_id', type: 'INTEGER', key: 'PK' },
      { name: 'store_id', type: 'INTEGER', key: 'FK → stores' },
      { name: 'employee_id', type: 'INTEGER', key: 'FK → employees' },
      { name: 'sale_datetime', type: 'TEXT' },
      { name: 'customer_type', type: 'TEXT' },
      { name: 'payment_method', type: 'TEXT' },
      { name: 'discount_amount', type: 'REAL' },
      { name: 'tax_amount', type: 'REAL' },
      { name: 'recorded_total', type: 'REAL' },
      { name: 'receipt_number', type: 'TEXT' },
      { name: 'sales_channel', type: 'TEXT' }
    ]
  },
  sale_items: {
    name: 'sale_items',
    group: 'Transactions',
    rows: 2926,
    x: 700,
    y: 300,
    pk: 'sale_item_id',
    summary: 'Individual line items tying products and quantities back to each sale header.',
    columns: [
      { name: 'sale_item_id', type: 'INTEGER', key: 'PK' },
      { name: 'sale_id', type: 'INTEGER', key: 'FK → sales' },
      { name: 'product_id', type: 'INTEGER', key: 'FK → products' },
      { name: 'quantity', type: 'INTEGER' },
      { name: 'unit_price', type: 'REAL' },
      { name: 'line_discount', type: 'REAL' },
      { name: 'line_total', type: 'REAL' }
    ]
  },
  refunds: {
    name: 'refunds',
    group: 'Transactions',
    rows: 55,
    x: 470,
    y: 196,
    pk: 'refund_id',
    summary: '55 return & refund records with reason codes and processing employee.',
    columns: [
      { name: 'refund_id', type: 'INTEGER', key: 'PK' },
      { name: 'sale_id', type: 'INTEGER', key: 'FK → sales' },
      { name: 'store_id', type: 'INTEGER', key: 'FK → stores' },
      { name: 'refund_date', type: 'TEXT' },
      { name: 'refund_amount', type: 'REAL' },
      { name: 'refund_reason', type: 'TEXT' },
      { name: 'processed_by_employee_id', type: 'INTEGER', key: 'FK → employees' }
    ]
  }
};

export const LUXOPTICS_RELATIONS = [
  { from: 'employees', to: 'stores', label: 'store_id' },
  { from: 'supplier_invoices', to: 'stores', label: 'store_id' },
  { from: 'inventory', to: 'stores', label: 'store_id' },
  { from: 'inventory', to: 'products', label: 'product_id' },
  { from: 'physical_counts', to: 'inventory', label: 'store + product' },
  { from: 'physical_counts', to: 'products', label: 'product_id' },
  { from: 'products', to: 'brands', label: 'brand_id' },
  { from: 'sales', to: 'stores', label: 'store_id' },
  { from: 'sales', to: 'employees', label: 'employee_id' },
  { from: 'sale_items', to: 'sales', label: 'sale_id' },
  { from: 'sale_items', to: 'products', label: 'product_id' },
  { from: 'refunds', to: 'sales', label: 'sale_id' },
  { from: 'refunds', to: 'stores', label: 'store_id' }
];
