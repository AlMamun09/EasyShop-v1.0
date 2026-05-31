import { db } from '@/data/db'
import type { Product } from '@/domain/types'

type CreateProductInput = Omit<Product, 'id' | 'created_at' | 'updated_at' | 'is_deleted'>
type UpdateProductInput = Partial<Omit<Product, 'id' | 'created_at' | 'updated_at' | 'is_deleted'>>

function escapeForLike(s: string): string {
  return s.replace(/[%_\\]/g, '\\$&')
}

export const productRepository = {
  async getAll(storeId: number): Promise<Product[]> {
    return db.products
      .where('store_id')
      .equals(storeId)
      .filter((p) => !p.is_deleted)
      .toArray()
  },

  async getById(id: number): Promise<Product | undefined> {
    return db.products.get(id)
  },

  async getByBarcode(barcode: string): Promise<Product | undefined> {
    return db.products.where('barcode').equals(barcode).first()
  },

  async getBySku(sku: string): Promise<Product | undefined> {
    return db.products.where('sku').equals(sku).first()
  },

  async search(query: string, storeId: number): Promise<Product[]> {
    const lower = query.toLowerCase()
    const escaped = escapeForLike(lower)
    const pattern = escaped.split(/\s+/).filter(Boolean)

    return db.products
      .where('store_id')
      .equals(storeId)
      .filter((p) => {
        if (p.is_deleted) return false

        const fields = [
          p.name_bn.toLowerCase(),
          p.name_en.toLowerCase(),
          p.sku.toLowerCase(),
          p.barcode?.toLowerCase() ?? '',
        ]

        return pattern.every((term) =>
          fields.some((f) => f.includes(term)),
        )
      })
      .toArray()
  },

  async getLowStock(storeId: number): Promise<Product[]> {
    return db.products
      .where('store_id')
      .equals(storeId)
      .filter((p) => !p.is_deleted && p.stock_qty <= p.low_stock_threshold)
      .toArray()
  },

  async getExpiring(storeId: number, withinDays: number): Promise<Product[]> {
    const cutoff = new Date()
    cutoff.setDate(cutoff.getDate() + withinDays)

    return db.products
      .where('store_id')
      .equals(storeId)
      .filter((p) => {
        if (p.is_deleted || !p.expiry_date) return false
        return new Date(p.expiry_date) <= cutoff
      })
      .toArray()
  },

  async create(input: CreateProductInput): Promise<number> {
    return db.products.add(input as unknown as Product)
  },

  async update(id: number, changes: UpdateProductInput): Promise<number> {
    return db.products.update(id, changes)
  },

  async softDelete(id: number): Promise<void> {
    await db.products.update(id, { is_deleted: true })
  },

  async adjustStock(id: number, qtyChange: number): Promise<void> {
    await db.transaction('rw', db.products, async () => {
      const product = await db.products.get(id)
      if (!product) throw new Error(`Product ${id} not found`)
      const newQty = Math.max(0, product.stock_qty + qtyChange)
      await db.products.update(id, { stock_qty: newQty })
    })
  },
}
