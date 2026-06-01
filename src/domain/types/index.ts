export interface Store {
  id?: number
  name: string
  type: 'retail' | 'pharmacy' | 'wholesale' | 'specialty'
  address?: string
  phone?: string
  currency: string
  tax_rate?: number
  created_at: string
  updated_at: string
  is_deleted: boolean
}

export interface Product {
  id?: number
  sku: string
  barcode?: string
  name_bn: string
  name_en: string
  category_id?: number
  brand?: string
  unit: string
  cost_price: number
  selling_price: number
  stock_qty: number
  low_stock_threshold: number
  expiry_date?: string
  image_data?: string
  tags?: string
  store_id: number
  created_at: string
  updated_at: string
  is_deleted: boolean
}

export interface Category {
  id?: number
  name_bn: string
  name_en: string
  parent_id?: number
  created_at: string
  updated_at: string
  is_deleted: boolean
}

export interface Invoice {
  id?: number
  invoice_no: string
  customer_id?: number
  employee_id?: number
  subtotal: number
  discount: number
  tax: number
  total: number
  paid_amount: number
  due_amount: number
  payment_method: 'cash' | 'bkash' | 'nagad' | 'rocket' | 'card' | 'baki'
  status: 'draft' | 'completed' | 'refunded'
  note?: string
  store_id: number
  date: string
  created_at: string
  updated_at: string
  is_deleted: boolean
}

export interface InvoiceItem {
  id?: number
  invoice_id: number
  product_id: number
  quantity: number
  unit_price: number
  discount: number
  total: number
}

export interface Customer {
  id?: number
  name: string
  phone: string
  address?: string
  nid?: string
  total_due: number
  credit_limit?: number
  loyalty_points: number
  group_id?: number
  store_id: number
  created_at: string
  updated_at: string
  is_deleted: boolean
}

export interface CustomerPayment {
  id?: number
  customer_id: number
  amount: number
  payment_method: string
  note?: string
  date: string
  created_at: string
}

export interface Supplier {
  id?: number
  name: string
  company?: string
  phone: string
  address?: string
  total_due: number
  store_id: number
  created_at: string
  updated_at: string
  is_deleted: boolean
}

export interface Purchase {
  id?: number
  supplier_id: number
  invoice_no: string
  total: number
  paid: number
  due: number
  date: string
  store_id: number
  created_at: string
  updated_at: string
  is_deleted: boolean
}

export interface PurchaseItem {
  id?: number
  purchase_id: number
  product_id: number
  quantity: number
  unit_price: number
  total: number
}

export interface Expense {
  id?: number
  category: string
  amount: number
  note?: string
  date: string
  employee_id?: number
  store_id: number
  created_at: string
}

export interface Employee {
  id?: number
  name: string
  phone: string
  role: 'owner' | 'manager' | 'cashier' | 'viewer'
  salary: number
  join_date: string
  nid?: string
  address?: string
  store_id: number
  created_at: string
  updated_at: string
  is_deleted: boolean
}

export interface Attendance {
  id?: number
  employee_id: number
  date: string
  status: 'present' | 'absent' | 'half-day' | 'leave'
  created_at: string
}

export interface StockAdjustment {
  id?: number
  product_id: number
  qty_change: number
  reason: string
  note?: string
  employee_id?: number
  date: string
  created_at: string
}

export interface AuditLog {
  id?: number
  employee_id?: number
  action: string
  table_name: string
  record_id: number
  old_value_json?: string
  new_value_json?: string
  timestamp: string
}

export interface StoreSetting {
  id?: number
  store_id: number
  key: string
  value: string
}

export type NavItem = 'dashboard' | 'sales' | 'inventory' | 'customers' | 'suppliers' | 'accounting' | 'employees' | 'reports' | 'settings'
