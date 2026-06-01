import { useState, useMemo, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/shared/components/ui/Card'
import { Modal } from '@/shared/components/ui/Modal'
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal'
import { Button } from '@/shared/components/ui/Button'
import { SearchBar } from '@/shared/components/ui/SearchBar'
import { useProducts } from '../hooks/useProducts'
import { useCategories } from '../hooks/useCategories'
import { Plus, Package, Pencil, Trash2, FolderTree, MoreVertical, X, Check, SlidersHorizontal, Copy, Clock, Download, Upload, CheckCircle, AlertCircle } from 'lucide-react'
import { AddProductModal } from '../components/AddProductModal'
import { AddCategoryModal } from '../components/AddCategoryModal'
import { StockAdjustmentModal } from '../components/StockAdjustmentModal'
import { StockAdjustmentHistoryModal } from '../components/StockAdjustmentHistoryModal'
import { useToastStore } from '@/shared/components/ui/Toast'
import { productRepository } from '@/data/repositories/productRepository'
import type { Product } from '@/domain/types'

const toast = (type: 'success' | 'error' | 'warning', message: string) => {
  useToastStore.getState().show(type, message)
}

type StockKey = 'in' | 'low' | 'out'

const stockOptions: { key: StockKey; label: string }[] = [
  { key: 'in', label: 'In Stock' },
  { key: 'low', label: 'Low Stock' },
  { key: 'out', label: 'Out of Stock' },
]

function ProductCard({ product, onAdjustStock, onEdit, onDuplicate, onDelete, onHistory }: {
  product: Product
  onAdjustStock: (p: Product) => void
  onEdit: (p: Product) => void
  onDuplicate: (p: Product) => void
  onDelete: (p: Product) => void
  onHistory: (p: Product) => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  const stockStatus = product.stock_qty === 0
    ? { label: 'Out of Stock', variant: 'danger' as const }
    : product.stock_qty <= product.low_stock_threshold
      ? { label: 'Low Stock', variant: 'warning' as const }
      : { label: 'In Stock', variant: 'success' as const }

  const updated = new Date(product.updated_at)
  const daysAgo = Math.floor((Date.now() - updated.getTime()) / 86400000)
  const lastUpdated = daysAgo === 0 ? 'Today' : daysAgo === 1 ? 'Yesterday' : `${daysAgo}d ago`
  const margin = product.cost_price > 0
    ? Math.round(((product.selling_price - product.cost_price) / product.cost_price) * 100)
    : null

  return (
    <div className="rounded-xl border border-neutral-200/70 bg-white transition-shadow hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
      {/* Main row - visible on all screens */}
      <div className="flex items-center gap-3 px-3 py-2.5">
        <div className="size-10 shrink-0 overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-800 sm:size-12">
          {product.image_data ? (
            <img src={product.image_data} alt="" className="size-full object-cover" />
          ) : (
            <div className="flex size-full items-center justify-center bg-brand-50 text-sm font-semibold text-brand-700 dark:bg-brand-900/30 dark:text-brand-400">
              {product.name_en.split(' ').map(w => w[0]).filter(Boolean).slice(0, 2).join('').toUpperCase()}
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          {/* Name + SKU column */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h3 className="truncate text-sm font-semibold text-neutral-900 dark:text-neutral-100 sm:text-base">
                {product.name_en}
              </h3>
              {product.name_bn && (
                <span className="hidden truncate text-xs text-neutral-500 sm:inline">
                  ({product.name_bn})
                </span>
              )}
              <span className={`sm:hidden shrink-0 inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                stockStatus.variant === 'success' ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                stockStatus.variant === 'warning' ? 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400'
              }`}>
                <span className={`size-1.5 rounded-full ${
                  stockStatus.variant === 'success' ? 'bg-green-500' :
                  stockStatus.variant === 'warning' ? 'bg-amber-500' : 'bg-red-500'
                }`} />
                {stockStatus.label}
              </span>
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-neutral-400">
              <span className="rounded bg-neutral-100 px-1.5 py-0.5 font-medium dark:bg-neutral-800">
                {product.sku}
              </span>
              <span className="sm:hidden text-brand-600 font-medium" onClick={() => onAdjustStock(product)}>
                Stock:{product.stock_qty}
              </span>
              {product.brand && <span className="hidden sm:inline">{product.brand}</span>}
            </div>
          </div>

          {/* Desktop metrics row */}
          <div className="hidden items-center gap-4 sm:flex">
            <div onClick={() => onAdjustStock(product)} className="cursor-pointer text-right sm:text-left">
              <p className="text-[10px] font-medium uppercase tracking-wider text-neutral-400">Stock</p>
              <p className={`text-sm font-bold leading-tight ${
                product.stock_qty === 0 ? 'text-red-600' :
                product.stock_qty <= product.low_stock_threshold ? 'text-amber-600' :
                'text-neutral-900 dark:text-neutral-100'
              }`}>
                {product.stock_qty}
              </p>
            </div>
            <div className="h-8 w-px bg-neutral-200 dark:bg-neutral-700" />
            <div className="text-right sm:text-left">
              <p className="text-[10px] font-medium uppercase tracking-wider text-neutral-400">Price</p>
              <p className="text-sm font-bold leading-tight text-neutral-900 dark:text-neutral-100">
                ৳{product.selling_price}
              </p>
            </div>
            <div className="h-8 w-px bg-neutral-200 dark:bg-neutral-700" />
            <div className="text-right sm:text-left">
              <p className="text-[10px] font-medium uppercase tracking-wider text-neutral-400">Cost</p>
              <p className="text-sm font-bold leading-tight text-neutral-900 dark:text-neutral-100">
                ৳{product.cost_price}
              </p>
            </div>
            {margin != null && (
              <>
                <div className="h-8 w-px bg-neutral-200 dark:bg-neutral-700" />
                <div className="text-right sm:text-left">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-neutral-400">Margin</p>
                  <p className={`text-sm font-bold leading-tight ${
                    margin >= 30 ? 'text-green-600' : margin >= 10 ? 'text-amber-600' : 'text-red-600'
                  }`}>
                    {margin}%
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Status badge - desktop */}
          <span className={`max-sm:hidden inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
            stockStatus.variant === 'success' ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
            stockStatus.variant === 'warning' ? 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
            'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400'
          }`}>
            <span className={`size-1.5 rounded-full ${
              stockStatus.variant === 'success' ? 'bg-green-500' :
              stockStatus.variant === 'warning' ? 'bg-amber-500' : 'bg-red-500'
            }`} />
            {stockStatus.label}
          </span>
        </div>

        {/* Mobile price + menu */}
        <div className="flex items-center gap-1 sm:hidden">
          <span className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
            ৳{product.selling_price}
          </span>
          <div className="relative">
            <button
              onClick={() => setMenuOpen((p) => !p)}
              className="flex size-7 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-300 cursor-pointer"
            >
              <MoreVertical size={14} />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 top-full z-20 mt-0.5 w-36 overflow-hidden rounded-xl border border-neutral-200 bg-white py-1 shadow-lg dark:border-neutral-700 dark:bg-neutral-900">
                  <button onClick={() => { setMenuOpen(false); onAdjustStock(product) }} className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer">
                    <Package size={14} /><span>Adjust Stock</span>
                  </button>
                  <div className="mx-3 border-t border-neutral-100 dark:border-neutral-800" />
                  <button onClick={() => { setMenuOpen(false); onEdit(product) }} className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer">
                    <Pencil size={14} /><span>Edit</span>
                  </button>
                  <div className="mx-3 border-t border-neutral-100 dark:border-neutral-800" />
                  <button onClick={() => { setMenuOpen(false); onDuplicate(product) }} className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer">
                    <Copy size={14} /><span>Duplicate</span>
                  </button>
                  <div className="mx-3 border-t border-neutral-100 dark:border-neutral-800" />
                  <button onClick={() => { setMenuOpen(false); onHistory(product) }} className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer">
                    <Clock size={14} /><span>History</span>
                  </button>
                  <div className="mx-3 border-t border-neutral-100 dark:border-neutral-800" />
                  <button onClick={() => { setMenuOpen(false); onDelete(product) }} className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 cursor-pointer">
                    <Trash2 size={14} /><span>Delete</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Desktop menu */}
        <div className="relative hidden shrink-0 sm:block">
          <button
            onClick={() => setMenuOpen((p) => !p)}
            className="flex size-8 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-300 cursor-pointer"
          >
            <MoreVertical size={16} />
          </button>
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 top-full z-20 mt-0.5 w-36 overflow-hidden rounded-xl border border-neutral-200 bg-white py-1 shadow-lg dark:border-neutral-700 dark:bg-neutral-900">
                  <button onClick={() => { setMenuOpen(false); onAdjustStock(product) }} className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer">
                    <Package size={15} /><span>Adjust Stock</span>
                  </button>
                  <div className="mx-3 border-t border-neutral-100 dark:border-neutral-800" />
                  <button onClick={() => { setMenuOpen(false); onEdit(product) }} className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer">
                    <Pencil size={15} /><span>Edit</span>
                  </button>
                  <div className="mx-3 border-t border-neutral-100 dark:border-neutral-800" />
                  <button onClick={() => { setMenuOpen(false); onDuplicate(product) }} className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer">
                    <Copy size={15} /><span>Duplicate</span>
                  </button>
                  <div className="mx-3 border-t border-neutral-100 dark:border-neutral-800" />
                  <button onClick={() => { setMenuOpen(false); onHistory(product) }} className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer">
                    <Clock size={15} /><span>History</span>
                  </button>
                  <div className="mx-3 border-t border-neutral-100 dark:border-neutral-800" />
                  <button onClick={() => { setMenuOpen(false); onDelete(product) }} className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 cursor-pointer">
                    <Trash2 size={15} /><span>Delete</span>
                  </button>
                </div>
            </>
          )}
        </div>
      </div>

      {/* Mobile inline details — always visible */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-neutral-100 px-3 py-2 text-[11px] text-neutral-500 dark:border-neutral-800 sm:hidden">
        <span>Cost: ৳{product.cost_price}</span>
        {margin != null && (
          <span className={`font-medium ${margin >= 30 ? 'text-green-600' : margin >= 10 ? 'text-amber-600' : 'text-red-600'}`}>
            {margin}% margin
          </span>
        )}
        {product.expiry_date && <span>Exp: {product.expiry_date}</span>}
        {product.brand && <span>{product.brand}</span>}
        <span className="text-neutral-400">• {lastUpdated}</span>
      </div>

      {/* Desktop bottom bar */}
      <div className="hidden items-center justify-between border-t border-neutral-100 px-3 py-1.5 dark:border-neutral-800 sm:flex">
        <div className="flex items-center gap-3 text-[11px] text-neutral-400">
          {product.expiry_date && <span>Expires: {product.expiry_date}</span>}
          {product.brand && product.expiry_date && <span>•</span>}
          {product.brand && <span>Brand: {product.brand}</span>}
        </div>
        <span className="text-[11px] text-neutral-400">Updated {lastUpdated}</span>
      </div>
    </div>
  )
}

export function ProductListPage() {
  const { t } = useTranslation()
  const { products, loading, searchQuery, setSearchQuery, reload } = useProducts()
  const { categories } = useCategories()
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [duplicatingProduct, setDuplicatingProduct] = useState<Product | null>(null)
  const [showCategoryModal, setShowCategoryModal] = useState(false)
  const [adjustingProduct, setAdjustingProduct] = useState<Product | null>(null)
  const [historyProduct, setHistoryProduct] = useState<Product | null>(null)
  const [importing, setImporting] = useState(false)
  const [importResult, setImportResult] = useState<{ imported: number; updated: number; errors: number } | null>(null)
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [categoryIds, setCategoryIds] = useState<Set<number>>(new Set())
  const [stockKeys, setStockKeys] = useState<Set<StockKey>>(new Set())
  const [priceMin, setPriceMin] = useState<number | ''>('')
  const [priceMax, setPriceMax] = useState<number | ''>('')
  const [showFilters, setShowFilters] = useState(false)

  const toggleCategory = (id: number) => {
    setCategoryIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id); else next.add(id)
      return next
    })
  }

  const toggleStock = (key: StockKey) => {
    setStockKeys((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key); else next.add(key)
      return next
    })
  }

  const clearFilters = () => {
    setCategoryIds(new Set())
    setStockKeys(new Set())
    setPriceMin('')
    setPriceMax('')
  }

  const handleDelete = async (product: Product) => {
    setDeletingProduct(product)
  }

  const confirmDelete = async () => {
    if (!deletingProduct) return
    try {
      await productRepository.softDelete(deletingProduct.id!)
      toast('success', 'Product deleted')
      setDeletingProduct(null)
      reload()
    } catch {
      toast('error', 'Failed to delete product')
      setDeletingProduct(null)
    }
  }

  const handleExportCsv = () => {
    try {
      const headers = ['SKU', 'Name (EN)', 'Name (BN)', 'Barcode', 'Brand', 'Unit', 'Category ID', 'Cost Price', 'Selling Price', 'Stock Qty', 'Low Stock Threshold', 'Expiry Date']
      const rows = products.map((p) => [
        p.sku, p.name_en, p.name_bn, p.barcode || '', p.brand || '', p.unit,
        p.category_id ?? '', p.cost_price, p.selling_price, p.stock_qty,
        p.low_stock_threshold, p.expiry_date || '',
      ])
      const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `products-${new Date().toISOString().split('T')[0]}.csv`
      a.click()
      URL.revokeObjectURL(url)
      toast('success', 'Products exported successfully')
    } catch {
      toast('error', 'Failed to export products')
    }
  }

  const handleImportCsv = () => {
    fileInputRef.current?.click()
  }

  const processCsvFile = async (file: File) => {
    setImporting(true)
    try {
      const text = await file.text()
      const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
      if (lines.length < 2) { toast('error', 'CSV file is empty'); setImporting(false); return }
      const headerLine = lines[0].toLowerCase()
      if (!headerLine.includes('sku') || !headerLine.includes('name')) {
        toast('error', 'Invalid CSV format — expected SKU, name columns')
        setImporting(false)
        return
      }

      const rows = lines.slice(1)

      let imported = 0
      let updated = 0
      let errors = 0
      for (const line of rows) {
        try {
          const cols = line.split(',').map((c) => c.trim())
          const [sku, name_en, name_bn, barcode, brand, unit, , cost_price, selling_price, stock_qty, , expiry_date] = cols
          if (!sku || !name_en) { errors++; continue }
          const payload = {
            sku, name_en, name_bn: name_bn || '', barcode: barcode || undefined,
            brand: brand || '', unit: unit || 'pcs', cost_price: Number(cost_price) || 0,
            selling_price: Number(selling_price) || 0, stock_qty: Number(stock_qty) || 0,
            low_stock_threshold: 10, expiry_date: expiry_date || undefined,
            store_id: 1,
          } as const
          const existing = await productRepository.getBySku(sku)
          if (existing) {
            await productRepository.update(existing.id!, payload as any)
            updated++
          } else {
            await productRepository.create(payload as any)
            imported++
          }
        } catch { errors++ }
      }
      setImportResult({ imported, updated, errors })
      if (imported > 0 || updated > 0) reload()
    } catch (err) {
      console.error('CSV import error:', err)
      toast('error', 'Failed to import CSV')
    } finally {
      setImporting(false)
    }
  }

  const filtered = useMemo(() => {
    let result = products
    if (categoryIds.size > 0) {
      result = result.filter((p) => p.category_id != null && categoryIds.has(p.category_id))
    }
    if (stockKeys.size > 0) {
      result = result.filter((p) => {
        if (stockKeys.has('out') && p.stock_qty === 0) return true
        if (stockKeys.has('low') && p.stock_qty > 0 && p.stock_qty <= p.low_stock_threshold) return true
        if (stockKeys.has('in') && p.stock_qty > p.low_stock_threshold) return true
        return false
      })
    }
    if (priceMin !== '') {
      result = result.filter((p) => p.selling_price >= priceMin)
    }
    if (priceMax !== '') {
      result = result.filter((p) => p.selling_price <= priceMax)
    }
    return result
  }, [products, categoryIds, stockKeys, priceMin, priceMax])

  const activeCount = categoryIds.size + stockKeys.size + (priceMin !== '' ? 1 : 0) + (priceMax !== '' ? 1 : 0)

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h1 className="text-xl font-bold sm:text-2xl text-neutral-900 dark:text-neutral-100 truncate">
            {t('nav.inventory')}
          </h1>
          <p className="mt-0.5 text-sm text-neutral-500">
            {filtered.length} product{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="primary"
            size="md"
            onClick={() => { setShowAddModal(true); setEditingProduct(null); setDuplicatingProduct(null) }}
            className="gap-2"
          >
            <Package size={18} className="shrink-0" />
            <span className="max-sm:sr-only">Add Product</span>
          </Button>
          <Button
            variant="secondary"
            size="md"
            onClick={() => setShowCategoryModal(true)}
            className="gap-2"
          >
            <FolderTree size={18} className="shrink-0" />
            <span className="max-sm:sr-only">Add Category</span>
          </Button>
          <Button variant="secondary" size="md" onClick={handleExportCsv} className="gap-2">
            <Download size={18} className="shrink-0" />
            <span className="max-sm:sr-only">Export</span>
          </Button>
          <Button variant="secondary" size="md" onClick={handleImportCsv} className="gap-2" disabled={importing}>
            {importing ? <div className="size-4 animate-spin rounded-full border-2 border-neutral-400 border-t-transparent" /> : <Upload size={18} className="shrink-0" />}
            <span className="max-sm:sr-only">{importing ? 'Importing...' : 'Import'}</span>
          </Button>
        </div>
      </div>

      {/* Search + Filter toggle */}
      <div className="flex items-center gap-2">
        <div className="flex-1">
          <SearchBar
            placeholder="Search products by name, SKU or barcode..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button
          onClick={() => setShowFilters((p) => !p)}
          className={`relative flex size-[44px] shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
            showFilters || activeCount > 0
              ? 'border-brand-500 bg-brand-50 text-brand-700 dark:border-brand-600 dark:bg-brand-900/20 dark:text-brand-400'
              : 'border-neutral-300 text-neutral-500 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800'
          }`}
        >
          <SlidersHorizontal size={18} />
          {activeCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex size-4 items-center justify-center rounded-full bg-brand-600 text-[9px] font-bold text-white">
              {activeCount}
            </span>
          )}
        </button>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-3 py-2.5">
            {/* Category chips */}
            <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">Cat</span>
            {categories.map((cat) => {
              const active = categoryIds.has(cat.id!)
              return (
                <button
                  key={cat.id}
                  onClick={() => cat.id != null && toggleCategory(cat.id)}
                  className={`rounded-md px-2 py-1 text-[11px] font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-brand-700 text-white dark:bg-brand-600'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-700'
                  }`}
                >
                  {cat.name_en}
                </button>
              )
            })}

            {/* Status chips */}
            <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">Status</span>
            {stockOptions.map((opt) => {
              const active = stockKeys.has(opt.key)
              return (
                <button
                  key={opt.key}
                  onClick={() => toggleStock(opt.key)}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-brand-700 text-white dark:bg-brand-600'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-700'
                  }`}
                >
                  {active && <Check size={11} />}
                  <span className={`size-1.5 rounded-full ${
                    opt.key === 'in' ? 'bg-green-500' :
                    opt.key === 'low' ? 'bg-amber-500' : 'bg-red-500'
                  } ${active ? 'bg-white' : ''}`} />
                  {opt.label}
                </button>
              )
            })}

            {/* Price inputs */}
            <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">Price</span>
            <div className="relative w-20">
              <span className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-[11px] text-neutral-400">৳</span>
              <input
                type="number"
                min="0"
                value={priceMin}
                onChange={(e) => setPriceMin(e.target.value === '' ? '' : Number(e.target.value))}
                placeholder="Min"
                className="w-full rounded-md border border-neutral-300 bg-white py-1 pl-5 pr-2 text-[11px] font-medium focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:placeholder:text-neutral-500"
              />
            </div>
            <span className="-mx-1.5 text-[11px] text-neutral-400">—</span>
            <div className="relative w-20">
              <span className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-[11px] text-neutral-400">৳</span>
              <input
                type="number"
                min="0"
                value={priceMax}
                onChange={(e) => setPriceMax(e.target.value === '' ? '' : Number(e.target.value))}
                placeholder="Max"
                className="w-full rounded-md border border-neutral-300 bg-white py-1 pl-5 pr-2 text-[11px] font-medium focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:placeholder:text-neutral-500"
              />
            </div>

            {activeCount > 0 && (
              <button onClick={clearFilters} className="ml-auto text-[11px] font-medium text-red-500 hover:text-red-600 hover:underline dark:text-red-400 cursor-pointer">
                Clear all
              </button>
            )}
          </div>
        </div>
      )}

      {/* Active filter pills (collapsed) */}
      {activeCount > 0 && !showFilters && (
        <div className="flex flex-wrap gap-1.5">
          {[...categoryIds].map((id) => {
            const cat = categories.find((c) => c.id === id)
            if (!cat) return null
            return (
              <span key={`cat-${id}`} className="inline-flex items-center gap-1 rounded-lg bg-brand-50 px-2 py-1 text-xs font-medium text-brand-700 dark:bg-brand-900/20 dark:text-brand-400">
                {cat.name_en}
                <button onClick={() => toggleCategory(id)} className="cursor-pointer"><X size={12} /></button>
              </span>
            )
          })}
          {[...stockKeys].map((key) => {
            const opt = stockOptions.find((o) => o.key === key)
            if (!opt) return null
            return (
              <span key={`stock-${key}`} className="inline-flex items-center gap-1 rounded-lg bg-brand-50 px-2 py-1 text-xs font-medium text-brand-700 dark:bg-brand-900/20 dark:text-brand-400">
                {opt.label}
                <button onClick={() => toggleStock(key)} className="cursor-pointer"><X size={12} /></button>
              </span>
            )
          })}
          {priceMin !== '' && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-brand-50 px-2 py-1 text-xs font-medium text-brand-700 dark:bg-brand-900/20 dark:text-brand-400">
              Min: ৳{priceMin}
              <button onClick={() => setPriceMin('')} className="cursor-pointer"><X size={12} /></button>
            </span>
          )}
          {priceMax !== '' && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-brand-50 px-2 py-1 text-xs font-medium text-brand-700 dark:bg-brand-900/20 dark:text-brand-400">
              Max: ৳{priceMax}
              <button onClick={() => setPriceMax('')} className="cursor-pointer"><X size={12} /></button>
            </span>
          )}
        </div>
      )}

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="size-8 animate-spin rounded-full border-4 border-brand-200 border-t-brand-700" />
        </div>
      ) : filtered.length === 0 ? (
        <Card padding="lg">
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800">
              <Package className="size-7 text-neutral-400" />
            </div>
            <h3 className="text-base font-semibold text-neutral-700 dark:text-neutral-300">
              No products found
            </h3>
            <p className="mt-1 text-sm text-neutral-500">
              {activeCount > 0 ? 'Try adjusting your filters' : 'Add your first product to start selling'}
            </p>
            <Button variant="primary" className="mt-5" onClick={() => { setShowAddModal(true); setEditingProduct(null); setDuplicatingProduct(null) }}>
              <Plus size={18} />
              Add Product
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-2">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} onAdjustStock={setAdjustingProduct}
              onEdit={(p) => { setEditingProduct(p); setShowAddModal(true) }} onDuplicate={setDuplicatingProduct}
              onDelete={handleDelete} onHistory={setHistoryProduct} />
          ))}
        </div>
      )}

      <AddProductModal
        open={showAddModal || !!duplicatingProduct}
        onClose={() => { setShowAddModal(false); setEditingProduct(null); setDuplicatingProduct(null) }}
        onSuccess={reload}
        product={editingProduct ?? undefined}
        duplicateFrom={duplicatingProduct ?? undefined}
      />
      <AddCategoryModal
        open={showCategoryModal}
        onClose={() => setShowCategoryModal(false)}
        onSuccess={reload}
      />
      {adjustingProduct && (
        <StockAdjustmentModal
          open={!!adjustingProduct}
          onClose={() => setAdjustingProduct(null)}
          product={adjustingProduct}
          onSuccess={reload}
        />
      )}
      {historyProduct && (
        <StockAdjustmentHistoryModal
          open={!!historyProduct}
          onClose={() => setHistoryProduct(null)}
          product={historyProduct}
        />
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) { processCsvFile(file); e.target.value = '' }
        }}
        className="hidden"
      />

      {importResult && (
        <Modal open onClose={() => setImportResult(null)} title="Import Complete">
          <div className="flex flex-col items-center gap-3 py-6">
            {importResult.imported > 0 || importResult.updated > 0 ? (
              <CheckCircle size={48} className="text-green-500" />
            ) : (
              <AlertCircle size={48} className="text-amber-500" />
            )}
            <p className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              {importResult.imported} product{importResult.imported !== 1 ? 's' : ''} imported
              {importResult.updated > 0 && `, ${importResult.updated} updated`}
            </p>
            {importResult.errors > 0 && (
              <p className="text-sm text-neutral-500">{importResult.errors} product{importResult.errors !== 1 ? 's' : ''} skipped</p>
            )}
            <Button variant="primary" onClick={() => setImportResult(null)}>
              Done
            </Button>
          </div>
        </Modal>
      )}

      <ConfirmModal
        open={deletingProduct !== null}
        onClose={() => setDeletingProduct(null)}
        onConfirm={confirmDelete}
        title={`Delete "${deletingProduct?.name_en}"?`}
        message="This action cannot be undone. All data associated with this product will be permanently removed."
        confirmLabel="Delete"
        variant="danger"
      />
    </div>
  )
}
