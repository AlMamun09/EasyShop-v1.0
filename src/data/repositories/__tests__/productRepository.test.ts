import 'fake-indexeddb/auto'
import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { db } from '@/data/db'
import { productRepository } from '../productRepository'

describe('productRepository', () => {
  let storeId: number

  beforeAll(async () => {
    await db.open()
    storeId = await db.stores.add({
      name: 'Test Store',
      type: 'retail',
      currency: 'BDT',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      is_deleted: false,
    })
  })

  afterAll(async () => {
    await db.stores.delete(storeId)
    await db.delete()
  })

  it('should create a product and read it back', async () => {
    const id = await productRepository.create({
      sku: 'SKU-001',
      barcode: 'BARCODE-001',
      name_bn: 'পণ্য এক',
      name_en: 'Product One',
      unit: 'pcs',
      cost_price: 50,
      selling_price: 70,
      stock_qty: 100,
      low_stock_threshold: 10,
      store_id: storeId,
    })

    expect(id).toBeGreaterThan(0)

    const product = await productRepository.getById(id)
    expect(product).toBeDefined()
    expect(product!.name_en).toBe('Product One')
    expect(product!.sku).toBe('SKU-001')
    expect(product!.is_deleted).toBe(false)
    expect(product!.created_at).toBeDefined()
    expect(product!.updated_at).toBeDefined()
  })

  it('should search products', async () => {
    await productRepository.create({
      sku: 'SKU-002',
      name_bn: 'চাল',
      name_en: 'Rice',
      unit: 'kg',
      cost_price: 60,
      selling_price: 72,
      stock_qty: 200,
      low_stock_threshold: 20,
      store_id: storeId,
    })

    const results = await productRepository.search('rice', storeId)
    expect(results.length).toBeGreaterThan(0)
    expect(results.some((p) => p.name_en === 'Rice')).toBe(true)
  })

  it('should adjust stock', async () => {
    const id = await productRepository.create({
      sku: 'SKU-003',
      name_en: 'Stock Test',
      name_bn: 'স্টক টেস্ট',
      unit: 'pcs',
      cost_price: 10,
      selling_price: 15,
      stock_qty: 50,
      low_stock_threshold: 5,
      store_id: storeId,
    })

    await productRepository.adjustStock(id, -10)
    let product = await productRepository.getById(id)
    expect(product!.stock_qty).toBe(40)

    await productRepository.adjustStock(id, -100)
    product = await productRepository.getById(id)
    expect(product!.stock_qty).toBe(0)
  })
})
