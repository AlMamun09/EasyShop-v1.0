import Dexie, { type Table } from 'dexie'
import type {
  Store, Product, Category, Invoice, InvoiceItem,
  Customer, CustomerPayment, Supplier, Purchase, PurchaseItem,
  Expense, Employee, Attendance, StockAdjustment, AuditLog, StoreSetting,
} from '@/domain/types'

export class EasyShopDB extends Dexie {
  stores!: Table<Store, number>
  products!: Table<Product, number>
  categories!: Table<Category, number>
  invoices!: Table<Invoice, number>
  invoice_items!: Table<InvoiceItem, number>
  customers!: Table<Customer, number>
  customer_payments!: Table<CustomerPayment, number>
  suppliers!: Table<Supplier, number>
  purchases!: Table<Purchase, number>
  purchase_items!: Table<PurchaseItem, number>
  expenses!: Table<Expense, number>
  employees!: Table<Employee, number>
  attendance!: Table<Attendance, number>
  stock_adjustments!: Table<StockAdjustment, number>
  audit_log!: Table<AuditLog, number>
  store_settings!: Table<StoreSetting, number>

  constructor() {
    super('EasyShop')

    this.version(1).stores({
      stores: '++id, name, type, phone, is_deleted',
      products: '++id, &sku, &barcode, name_bn, name_en, category_id, brand, store_id, is_deleted',
      categories: '++id, name_bn, name_en, parent_id, is_deleted',
      invoices: '++id, invoice_no, customer_id, employee_id, date, status, store_id, is_deleted',
      invoice_items: '++id, invoice_id, product_id',
      customers: '++id, name, phone, group_id, store_id, is_deleted',
      customer_payments: '++id, customer_id, date',
      suppliers: '++id, name, phone, company, store_id, is_deleted',
      purchases: '++id, supplier_id, date, store_id, is_deleted',
      purchase_items: '++id, purchase_id, product_id',
      expenses: '++id, category, date, store_id',
      employees: '++id, name, phone, role, store_id, is_deleted',
      attendance: '++id, employee_id, date',
      stock_adjustments: '++id, product_id, employee_id, date',
      audit_log: '++id, employee_id, table_name, record_id, timestamp',
      store_settings: '++id, store_id, key, value',
    })

    this.version(2).stores({
      stores: '++id, name, type, phone, is_deleted',
      products: '++id, &sku, &barcode, name_bn, name_en, category_id, brand, store_id, is_deleted',
      categories: '++id, name_bn, name_en, parent_id, is_deleted',
      invoices: '++id, invoice_no, customer_id, employee_id, date, status, store_id, is_deleted',
      invoice_items: '++id, invoice_id, product_id',
      customers: '++id, name, phone, group_id, store_id, is_deleted',
      customer_payments: '++id, customer_id, date',
      suppliers: '++id, name, phone, company, store_id, is_deleted',
      purchases: '++id, supplier_id, date, store_id, is_deleted',
      purchase_items: '++id, purchase_id, product_id',
      expenses: '++id, category, date, store_id',
      employees: '++id, name, phone, role, store_id, is_deleted',
      attendance: '++id, employee_id, date',
      stock_adjustments: '++id, product_id, employee_id, date',
      audit_log: '++id, employee_id, table_name, record_id, timestamp',
      store_settings: '++id, store_id, key, value',
    })

    this.version(3).stores({
      stores: '++id, name, type, phone, is_deleted',
      products: '++id, &sku, &barcode, name_bn, name_en, category_id, brand, store_id, is_deleted, tags',
      categories: '++id, name_bn, name_en, parent_id, is_deleted',
      invoices: '++id, invoice_no, customer_id, employee_id, date, status, store_id, is_deleted',
      invoice_items: '++id, invoice_id, product_id',
      customers: '++id, name, phone, group_id, store_id, is_deleted',
      customer_payments: '++id, customer_id, date',
      suppliers: '++id, name, phone, company, store_id, is_deleted',
      purchases: '++id, supplier_id, date, store_id, is_deleted',
      purchase_items: '++id, purchase_id, product_id',
      expenses: '++id, category, date, store_id',
      employees: '++id, name, phone, role, store_id, is_deleted',
      attendance: '++id, employee_id, date',
      stock_adjustments: '++id, product_id, employee_id, date',
      audit_log: '++id, employee_id, table_name, record_id, timestamp',
      store_settings: '++id, store_id, key, value',
    })

    this.tables.forEach((table) => {
      table.hook('creating', (_primKey, obj) => {
        const now = new Date().toISOString()
        ;(obj as any).created_at = now
        ;(obj as any).updated_at = now
        if ((obj as any).is_deleted === undefined) {
          ;(obj as any).is_deleted = false
        }
      })

      table.hook('updating', (modifications) => {
        ;(modifications as any).updated_at = new Date().toISOString()
      })
    })
  }
}

export const db = new EasyShopDB()

// Auto-fix corrupted IndexedDB by deleting and recreating if upgrade fails
db.open().catch(async () => {
  await db.delete()
  await db.open()
})
