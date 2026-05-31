# EasyShop Phase 1a — Products & Inventory Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build product management, categories, stock adjustments, low stock alerts, expiry tracking, and purchase order entry.

**Architecture:** Each feature module follows the existing clean architecture pattern — `features/products/` and `features/inventory/` with components, hooks, and data access via Dexie repositories.

**Tech Stack:** React 19, TypeScript, Dexie.js, Zustand, react-i18next, Tailwind CSS 4, Lucide React

---

### Task 1: Product Data Access Layer (Repository)

**Files:**
- Create: `src/data/repositories/productRepository.ts`
- Create: `src/data/repositories/categoryRepository.ts`
- Create: `src/data/repositories/__tests__/productRepository.test.ts`

- [ ] **Step 1: Create product repository**

```typescript
// src/data/repositories/productRepository.ts
import { db } from '@/data/db'
import type { Product } from '@/domain/types'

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
    return db.products
      .where('store_id')
      .equals(storeId)
      .filter(
        (p) =>
          !p.is_deleted &&
          (p.name_bn.includes(lower) ||
            p.name_en.toLowerCase().includes(lower) ||
            p.sku.toLowerCase().includes(lower) ||
            (p.barcode && p.barcode.includes(lower))),
      )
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
    const cutoffStr = cutoff.toISOString().split('T')[0]
    return db.products
      .where('store_id')
      .equals(storeId)
      .filter(
        (p) =>
          !p.is_deleted &&
          p.expiry_date != null &&
          p.expiry_date <= cutoffStr,
      )
      .toArray()
  },

  async create(product: Omit<Product, 'id' | 'created_at' | 'updated_at' | 'is_deleted'>): Promise<number> {
    const now = new Date().toISOString()
    return db.products.add({
      ...product,
      created_at: now,
      updated_at: now,
      is_deleted: false,
    } as Product)
  },

  async update(id: number, changes: Partial<Product>): Promise<void> {
    changes.updated_at = new Date().toISOString()
    await db.products.update(id, changes)
  },

  async softDelete(id: number): Promise<void> {
    await db.products.update(id, {
      is_deleted: true,
      updated_at: new Date().toISOString(),
    })
  },

  async adjustStock(id: number, qtyChange: number): Promise<void> {
    const product = await db.products.get(id)
    if (!product) throw new Error('Product not found')
    const newQty = product.stock_qty + qtyChange
    await db.products.update(id, {
      stock_qty: Math.max(0, newQty),
      updated_at: new Date().toISOString(),
    })
  },
}
```

- [ ] **Step 2: Create category repository**

```typescript
// src/data/repositories/categoryRepository.ts
import { db } from '@/data/db'
import type { Category } from '@/domain/types'

export const categoryRepository = {
  async getAll(): Promise<Category[]> {
    return db.categories.filter((c) => !c.is_deleted).toArray()
  },

  async getById(id: number): Promise<Category | undefined> {
    return db.categories.get(id)
  },

  async getChildren(parentId: number): Promise<Category[]> {
    return db.categories
      .where('parent_id')
      .equals(parentId)
      .filter((c) => !c.is_deleted)
      .toArray()
  },

  async create(
    category: Omit<Category, 'id' | 'created_at' | 'updated_at' | 'is_deleted'>,
  ): Promise<number> {
    const now = new Date().toISOString()
    return db.categories.add({
      ...category,
      created_at: now,
      updated_at: now,
      is_deleted: false,
    } as Category)
  },

  async update(id: number, changes: Partial<Category>): Promise<void> {
    changes.updated_at = new Date().toISOString()
    await db.categories.update(id, changes)
  },

  async softDelete(id: number): Promise<void> {
    const children = await this.getChildren(id)
    for (const child of children) {
      await db.categories.update(child.id!, {
        parent_id: undefined,
        updated_at: new Date().toISOString(),
      })
    }
    await db.categories.update(id, {
      is_deleted: true,
      updated_at: new Date().toISOString(),
    })
  },
}
```

- [ ] **Step 3: Write tests for repositories**

```typescript
// src/data/repositories/__tests__/productRepository.test.ts
import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { db } from '@/data/db'
import { productRepository } from '../productRepository'
import { categoryRepository } from '../categoryRepository'

describe('productRepository', () => {
  beforeAll(async () => {
    await db.open()
    // Ensure clean state for test store
    const existing = await db.stores.where('name').equals('Test Store').first()
    if (!existing) {
      await db.stores.add({
        name: 'Test Store',
        type: 'retail',
        currency: 'BDT',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        is_deleted: false,
      })
    }
  })

  afterAll(async () => {
    await db.delete()
  })

  it('should create and retrieve a product', async () => {
    const store = await db.stores.where('name').equals('Test Store').first()!
    if (!store?.id) throw new Error('Store not found')

    const id = await productRepository.create({
      sku: 'TEST-001',
      barcode: '123456789',
      name_bn: 'টেস্ট পণ্য',
      name_en: 'Test Product',
      category_id: undefined,
      brand: 'TestBrand',
      unit: 'pcs',
      cost_price: 50,
      selling_price: 100,
      stock_qty: 10,
      low_stock_threshold: 5,
      store_id: store.id!,
    })

    const product = await productRepository.getById(id)
    expect(product).toBeDefined()
    expect(product!.name_en).toBe('Test Product')
    expect(product!.stock_qty).toBe(10)
  })

  it('should search products by name', async () => {
    const store = await db.stores.where('name').equals('Test Store').first()!
    const results = await productRepository.search('Test', store.id!)
    expect(results.length).toBeGreaterThan(0)
    expect(results[0].name_en).toContain('Test')
  })

  it('should adjust stock quantity', async () => {
    const store = await db.stores.where('name').equals('Test Store').first()!
    const product = await productRepository.search('TEST-001', store.id!).then((r) => r[0])

    await productRepository.adjustStock(product.id!, -3)
    const updated = await productRepository.getById(product.id!)
    expect(updated!.stock_qty).toBe(7)
  })
})
```

- [ ] **Step 4: Run tests**

```bash
npx vitest run src/data/repositories/__tests__/
```

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: add product and category repositories with tests"
```

---

### Task 2: Product List Page

**Files:**
- Create: `src/features/inventory/pages/ProductListPage.tsx`
- Create: `src/features/inventory/hooks/useProducts.ts`

- [ ] **Step 1: Create useProducts hook**

```typescript
// src/features/inventory/hooks/useProducts.ts
import { useState, useEffect, useCallback } from 'react'
import { productRepository } from '@/data/repositories/productRepository'
import type { Product } from '@/domain/types'

const DEFAULT_STORE_ID = 1

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  const loadProducts = useCallback(async () => {
    setLoading(true)
    try {
      const data = searchQuery
        ? await productRepository.search(searchQuery, DEFAULT_STORE_ID)
        : await productRepository.getAll(DEFAULT_STORE_ID)
      setProducts(data)
    } finally {
      setLoading(false)
    }
  }, [searchQuery])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  return { products, loading, searchQuery, setSearchQuery, reload: loadProducts }
}
```

- [ ] **Step 2: Create ProductListPage**

```typescript
// src/features/inventory/pages/ProductListPage.tsx
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/shared/components/ui/Card'
import { Button } from '@/shared/components/ui/Button'
import { Badge } from '@/shared/components/ui/Badge'
import { SearchBar } from '@/shared/components/ui/SearchBar'
import { useProducts } from '../hooks/useProducts'
import { Plus, Package, Pencil, Trash2, Search } from 'lucide-react'

export function ProductListPage() {
  const { t } = useTranslation()
  const { products, loading, searchQuery, setSearchQuery } = useProducts()
  const [showAddModal, setShowAddModal] = useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            {t('nav.inventory')}
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {products.length} {t('common.products') || 'products'}
          </p>
        </div>
        <Button variant="primary" size="lg" onClick={() => setShowAddModal(true)}>
          <Plus size={20} />
          {t('common.addProduct') || 'Add Product'}
        </Button>
      </div>

      {/* Search + Filters */}
      <div className="flex gap-3">
        <div className="flex-1">
          <SearchBar
            placeholder={t('common.searchProducts') || 'Search products...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="size-8 animate-spin rounded-full border-4 border-brand-200 border-t-brand-700" />
        </div>
      ) : products.length === 0 ? (
        <Card padding="lg">
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800">
              <Package className="size-8 text-neutral-400" />
            </div>
            <h3 className="text-lg font-semibold text-neutral-700 dark:text-neutral-300">
              {t('inventory.noProducts') || 'No products yet'}
            </h3>
            <p className="mt-1 text-sm text-neutral-500">
              {t('inventory.addFirstProduct') || 'Add your first product to start selling'}
            </p>
            <Button variant="primary" className="mt-6" onClick={() => setShowAddModal(true)}>
              <Plus size={18} />
              {t('common.addProduct') || 'Add Product'}
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <Card key={product.id} padding="md" className="group">
              <div className="flex items-start justify-between">
                <div className="flex size-11 items-center justify-center rounded-lg bg-brand-50 dark:bg-brand-900/20">
                  <Package className="size-5 text-brand-600 dark:text-brand-400" />
                </div>
                <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  <button className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 cursor-pointer">
                    <Pencil size={16} />
                  </button>
                  <button className="rounded-lg p-1.5 text-neutral-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 cursor-pointer">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="mt-3">
                <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                  {product.name_en}
                </h3>
                {product.name_bn && (
                  <p className="text-sm text-neutral-500">{product.name_bn}</p>
                )}
                <p className="mt-1 text-xs text-neutral-400">SKU: {product.sku}</p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-3 dark:border-neutral-800">
                <div>
                  <p className="text-sm text-neutral-500">
                    {t('inventory.stock') || 'Stock'}
                  </p>
                  <p className={`text-lg font-bold ${
                    product.stock_qty <= product.low_stock_threshold
                      ? 'text-red-600'
                      : 'text-neutral-900 dark:text-neutral-100'
                  }`}>
                    {product.stock_qty}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-neutral-500">
                    {t('inventory.price') || 'Price'}
                  </p>
                  <p className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    ৳{product.selling_price}
                  </p>
                </div>
              </div>
              {product.stock_qty <= product.low_stock_threshold && (
                <Badge variant="danger" className="mt-2 w-full justify-center">
                  {t('inventory.lowStock') || 'Low Stock'}
                </Badge>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 3: Update the router** — Add product list route at `/inventory`

- [ ] **Step 4: Build + commit**

```bash
npm run build
git add -A && git commit -m "feat: add product list page with search and grid view"
```

---

### Task 3: Add/Edit Product Modal

**Files:**
- Create: `src/features/inventory/components/ProductForm.tsx`
- Create: `src/features/inventory/components/AddProductModal.tsx`
- Create: `src/features/inventory/hooks/useCategories.ts`

- [ ] **Step 1: Create useCategories hook**

```typescript
// src/features/inventory/hooks/useCategories.ts
import { useState, useEffect } from 'react'
import { categoryRepository } from '@/data/repositories/categoryRepository'
import type { Category } from '@/domain/types'

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    categoryRepository.getAll().then(setCategories)
  }, [])

  return { categories }
}
```

- [ ] **Step 2: Create ProductForm component (used in both add and edit)**

```typescript
// src/features/inventory/components/ProductForm.tsx
import { useTranslation } from 'react-i18next'
import { Input } from '@/shared/components/ui/Input'
import { Select } from '@/shared/components/ui/Select'
import { Button } from '@/shared/components/ui/Button'
import { useState } from 'react'
import type { Product } from '@/domain/types'
import { useCategories } from '../hooks/useCategories'

interface ProductFormData {
  name_en: string
  name_bn: string
  sku: string
  barcode: string
  brand: string
  unit: string
  category_id: number | undefined
  cost_price: number
  selling_price: number
  stock_qty: number
  low_stock_threshold: number
  expiry_date: string
}

interface ProductFormProps {
  initial?: Product
  onSave: (data: ProductFormData) => Promise<void>
  onCancel: () => void
  saving?: boolean
}

const units = [
  { value: 'pcs', label: 'Pieces (পিস)' },
  { value: 'kg', label: 'Kilogram (কেজি)' },
  { value: 'g', label: 'Gram (গ্রাম)' },
  { value: 'l', label: 'Liter (লিটার)' },
  { value: 'ml', label: 'Milliliter (মি.লি)' },
  { value: 'box', label: 'Box (বক্স)' },
  { value: 'pack', label: 'Pack (প্যাকেট)' },
  { value: 'dozen', label: 'Dozen (ডজন)' },
]

export function ProductForm({ initial, onSave, onCancel, saving }: ProductFormProps) {
  const { t } = useTranslation()
  const { categories } = useCategories()
  const [form, setForm] = useState<ProductFormData>({
    name_en: initial?.name_en || '',
    name_bn: initial?.name_bn || '',
    sku: initial?.sku || '',
    barcode: initial?.barcode || '',
    brand: initial?.brand || '',
    unit: initial?.unit || 'pcs',
    category_id: initial?.category_id,
    cost_price: initial?.cost_price || 0,
    selling_price: initial?.selling_price || 0,
    stock_qty: initial?.stock_qty || 0,
    low_stock_threshold: initial?.low_stock_threshold || 10,
    expiry_date: initial?.expiry_date || '',
  })

  const update = (field: keyof ProductFormData, value: string | number | undefined) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await onSave(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Name (English) *"
          value={form.name_en}
          onChange={(e) => update('name_en', e.target.value)}
          required
        />
        <Input
          label="Name (বাংলা)"
          value={form.name_bn}
          onChange={(e) => update('name_bn', e.target.value)}
        />
        <Input
          label="SKU *"
          value={form.sku}
          onChange={(e) => update('sku', e.target.value)}
          required
          placeholder="e.g. PRD-001"
        />
        <Input
          label="Barcode"
          value={form.barcode}
          onChange={(e) => update('barcode', e.target.value)}
        />
        <Input
          label="Brand"
          value={form.brand}
          onChange={(e) => update('brand', e.target.value)}
        />
        <Select
          label="Unit *"
          value={form.unit}
          onChange={(e) => update('unit', e.target.value)}
          options={units}
        />
        <Select
          label="Category"
          value={form.category_id?.toString() || ''}
          onChange={(e) => update('category_id', e.target.value ? Number(e.target.value) : undefined)}
          options={[
            { value: '', label: 'No category' },
            ...categories.map((c) => ({ value: c.id!.toString(), label: c.name_en })),
          ]}
        />
        <Input
          label="Expiry Date"
          type="date"
          value={form.expiry_date}
          onChange={(e) => update('expiry_date', e.target.value)}
        />
      </div>

      <hr className="border-neutral-200 dark:border-neutral-700" />

      <div className="grid gap-4 sm:grid-cols-3">
        <Input
          label="Cost Price (৳) *"
          type="number"
          min="0"
          step="0.01"
          value={form.cost_price}
          onChange={(e) => update('cost_price', Number(e.target.value))}
          required
        />
        <Input
          label="Selling Price (৳) *"
          type="number"
          min="0"
          step="0.01"
          value={form.selling_price}
          onChange={(e) => update('selling_price', Number(e.target.value))}
          required
        />
        <Input
          label="Stock Quantity *"
          type="number"
          min="0"
          value={form.stock_qty}
          onChange={(e) => update('stock_qty', Number(e.target.value))}
          required
        />
      </div>

      <Input
        label="Low Stock Alert Threshold"
        type="number"
        min="0"
        value={form.low_stock_threshold}
        onChange={(e) => update('low_stock_threshold', Number(e.target.value))}
      />

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          {t('common.cancel')}
        </Button>
        <Button type="submit" variant="primary" loading={saving}>
          {initial ? t('common.save') : t('common.addProduct') || 'Add Product'}
        </Button>
      </div>
    </form>
  )
}
```

- [ ] **Step 3: Create AddProductModal**

```typescript
// src/features/inventory/components/AddProductModal.tsx
import { Modal } from '@/shared/components/ui/Modal'
import { useToastStore } from '@/shared/components/ui/Toast'
import { productRepository } from '@/data/repositories/productRepository'
import { ProductForm } from './ProductForm'

interface AddProductModalProps {
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

export function AddProductModal({ open, onClose, onSuccess }: AddProductModalProps) {
  const toast = useToastStore((s) => s.show)

  const handleSave = async (data: any) => {
    try {
      await productRepository.create({
        ...data,
        store_id: 1,
      })
      toast('success', 'Product added successfully')
      onSuccess()
      onClose()
    } catch (err) {
      toast('error', 'Failed to add product')
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Add Product">
      <ProductForm onSave={handleSave} onCancel={onClose} />
    </Modal>
  )
}
```

- [ ] **Step 4: Wire AddProductModal into ProductListPage** — Import and use the modal, passing `reload` on success

- [ ] **Step 5: Build + commit**

```bash
npm run build
git add -A && git commit -m "feat: add product form and add product modal"
```

---

### Task 4: Category Management

**Files:**
- Create: `src/features/inventory/components/CategoryManager.tsx`

- [ ] **Step 1: Create CategoryManager component**

```typescript
// src/features/inventory/components/CategoryManager.tsx
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Card, CardTitle } from '@/shared/components/ui/Card'
import { Button } from '@/shared/components/ui/Button'
import { Input } from '@/shared/components/ui/Input'
import { Badge } from '@/shared/components/ui/Badge'
import { categoryRepository } from '@/data/repositories/categoryRepository'
import { useToastStore } from '@/shared/components/ui/Toast'
import { FolderTree, Plus, Pencil, Trash2, ChevronRight } from 'lucide-react'
import type { Category } from '@/domain/types'

export function CategoryManager() {
  const { t } = useTranslation()
  const toast = useToastStore((s) => s.show)
  const [categories, setCategories] = useState<Category[]>([])
  const [newNameEn, setNewNameEn] = useState('')
  const [newNameBn, setNewNameBn] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)

  const load = async () => {
    const data = await categoryRepository.getAll()
    setCategories(data)
  }

  useEffect(() => { load() }, [])

  const handleAdd = async () => {
    if (!newNameEn.trim()) return
    await categoryRepository.create({ name_en: newNameEn, name_bn: newNameBn, parent_id: undefined })
    toast('success', 'Category added')
    setNewNameEn('')
    setNewNameBn('')
    load()
  }

  const handleDelete = async (id: number) => {
    await categoryRepository.softDelete(id)
    toast('success', 'Category deleted')
    load()
  }

  return (
    <Card padding="lg">
      <div className="flex items-center gap-2 mb-4">
        <FolderTree className="size-5 text-neutral-500" />
        <CardTitle>{t('inventory.categories') || 'Categories'}</CardTitle>
      </div>

      {/* Add new category */}
      <div className="flex gap-2 mb-4">
        <Input
          placeholder="Name (English)"
          value={newNameEn}
          onChange={(e) => setNewNameEn(e.target.value)}
          className="flex-1"
        />
        <Input
          placeholder="নাম (বাংলা)"
          value={newNameBn}
          onChange={(e) => setNewNameBn(e.target.value)}
          className="flex-1"
        />
        <Button variant="primary" onClick={handleAdd} disabled={!newNameEn.trim()}>
          <Plus size={18} />
        </Button>
      </div>

      {/* Category list */}
      <div className="space-y-1">
        {categories.length === 0 ? (
          <p className="py-8 text-center text-sm text-neutral-400">
            {t('inventory.noCategories') || 'No categories yet'}
          </p>
        ) : (
          categories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800/50"
            >
              <div className="flex items-center gap-2">
                <ChevronRight size={14} className="text-neutral-400" />
                <span className="font-medium text-neutral-700 dark:text-neutral-300">
                  {cat.name_en}
                </span>
                {cat.name_bn && (
                  <span className="text-sm text-neutral-400">({cat.name_bn})</span>
                )}
              </div>
              <button
                onClick={() => handleDelete(cat.id!)}
                className="rounded p-1 text-neutral-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 cursor-pointer"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))
        )}
      </div>
    </Card>
  )
}
```

- [ ] **Step 2: Add category management to product list page** — Add a tab or section toggle

- [ ] **Step 3: Build + commit**

```bash
npm run build
git add -A && git commit -m "feat: add category management with CRUD"
```

---

### Task 5: Stock Adjustment

**Files:**
- Create: `src/features/inventory/components/StockAdjustmentModal.tsx`

- [ ] **Step 1: Create StockAdjustmentModal**

```typescript
// src/features/inventory/components/StockAdjustmentModal.tsx
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Modal } from '@/shared/components/ui/Modal'
import { Input } from '@/shared/components/ui/Input'
import { Select } from '@/shared/components/ui/Select'
import { Button } from '@/shared/components/ui/Button'
import { useToastStore } from '@/shared/components/ui/Toast'
import { productRepository } from '@/data/repositories/productRepository'
import { db } from '@/data/db'
import type { Product } from '@/domain/types'

interface StockAdjustmentModalProps {
  open: boolean
  onClose: () => void
  product: Product
  onSuccess: () => void
}

const reasons = [
  { value: 'opening_stock', label: 'Opening Stock' },
  { value: 'purchase', label: 'Purchase Received' },
  { value: 'damage', label: 'Damaged / Expired' },
  { value: 'loss', label: 'Lost / Missing' },
  { value: 'return', label: 'Customer Return' },
  { value: 'correction', label: 'Count Correction' },
]

export function StockAdjustmentModal({ open, onClose, product, onSuccess }: StockAdjustmentModalProps) {
  const { t } = useTranslation()
  const toast = useToastStore((s) => s.show)
  const [qtyChange, setQtyChange] = useState(0)
  const [reason, setReason] = useState('correction')
  const [note, setNote] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (qtyChange === 0) {
      toast('warning', 'Quantity change must not be zero')
      return
    }
    setSaving(true)
    try {
      await productRepository.adjustStock(product.id!, qtyChange)
      await db.stock_adjustments.add({
        product_id: product.id!,
        qty_change: qtyChange,
        reason,
        note: note || undefined,
        date: new Date().toISOString().split('T')[0],
        created_at: new Date().toISOString(),
      })
      toast('success', `Stock adjusted by ${qtyChange > 0 ? '+' : ''}${qtyChange}`)
      onSuccess()
      onClose()
    } catch {
      toast('error', 'Failed to adjust stock')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={`Adjust Stock: ${product.name_en}`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-lg bg-neutral-50 p-3 dark:bg-neutral-800/50">
          <p className="text-sm text-neutral-500">Current Stock</p>
          <p className="text-2xl font-bold">{product.stock_qty}</p>
        </div>

        <Input
          label="Quantity Change"
          type="number"
          value={qtyChange}
          onChange={(e) => setQtyChange(Number(e.target.value))}
          placeholder="Positive to add, negative to remove"
          required
        />

        <Select
          label="Reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          options={reasons}
        />

        <Input
          label="Note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" variant="primary" loading={saving}>
            {t('common.save')}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
```

- [ ] **Step 2: Integrate into product list** — Add stock adjust button on each product card

- [ ] **Step 3: Build + commit**

```bash
npm run build
git add -A && git commit -m "feat: add stock adjustment modal with reason tracking"
```

---

### Task 6: Low Stock Badge on Dashboard

**Files:**
- Modify: `src/features/dashboard/pages/DashboardPage.tsx`

- [ ] **Step 1: Connect dashboard low stock badge to real data**

Replace the hardcoded low stock KPI card with a live count using the product repository. Import `useProducts` or create a lightweight query to get low stock count.

```typescript
// In DashboardPage.tsx, add:
import { useEffect, useState } from 'react'
import { productRepository } from '@/data/repositories/productRepository'

const [lowStockCount, setLowStockCount] = useState(0)
const [productCount, setProductCount] = useState(0)

useEffect(() => {
  productRepository.getLowStock(1).then((items) => setLowStockCount(items.length))
  productRepository.getAll(1).then((items) => setProductCount(items.length))
}, [])
```

- [ ] **Step 2: Build + commit**

```bash
npm run build
git add -A && git commit -m "feat: connect dashboard low stock badge to live data"
```

---

### Task 7: Wire Router + i18n Keys

- [ ] **Step 1: Update router** — Replace the placeholder `/inventory` route with `<ProductListPage />`

```typescript
// src/app/router.tsx
import { ProductListPage } from '@/features/inventory/pages/ProductListPage'
// ...
{ path: 'inventory', element: <ProductListPage /> },
```

- [ ] **Step 2: Add missing i18n keys** to both `en.json` and `bn.json`

Add to `en.json`:
```json
{
  "common": {
    "addProduct": "Add Product",
    "products": "products",
    "searchProducts": "Search products..."
  },
  "inventory": {
    "stock": "Stock",
    "price": "Price",
    "lowStock": "Low Stock",
    "noProducts": "No products yet",
    "addFirstProduct": "Add your first product to start selling",
    "categories": "Categories",
    "noCategories": "No categories yet"
  }
}
```

Add Bengali equivalents to `bn.json`.

- [ ] **Step 3: Build + commit**

```bash
npm run build
git add -A && git commit -m "feat: wire inventory routes and i18n keys"
```

---

### Task 8: Final Review & Polish

- [ ] **Step 1: Run full test suite**

```bash
npx vitest run
```

- [ ] **Step 2: Run full build**

```bash
npm run build
```

- [ ] **Step 3: Commit any fixes**

```bash
git add -A && git commit -m "chore: polish and final fixes for products feature"
```
