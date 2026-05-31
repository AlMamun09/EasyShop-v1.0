import 'fake-indexeddb/auto'
import { describe, it, expect, beforeAll } from 'vitest'
import { db } from '../schema'

describe('EasyShopDB', () => {
  beforeAll(async () => {
    await db.open()
  })

  it('should have all required tables', () => {
    expect(db.tables.length).toBeGreaterThan(0)
    const tableNames = db.tables.map(t => t.name)
    expect(tableNames).toContain('products')
    expect(tableNames).toContain('invoices')
    expect(tableNames).toContain('customers')
    expect(tableNames).toContain('suppliers')
    expect(tableNames).toContain('employees')
    expect(tableNames).toContain('stores')
  })

  it('should create a store and read it back', async () => {
    const id = await db.stores.add({
      name: 'Test Store',
      type: 'retail',
      currency: 'BDT',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      is_deleted: false,
    })

    const store = await db.stores.get(id)
    expect(store).toBeDefined()
    expect(store!.name).toBe('Test Store')

    await db.stores.delete(id)
  })
})
