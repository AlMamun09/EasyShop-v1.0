import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/shared/components/ui/Card'
import { Button } from '@/shared/components/ui/Button'
import { Badge } from '@/shared/components/ui/Badge'
import { SearchBar } from '@/shared/components/ui/SearchBar'
import { useProducts } from '../hooks/useProducts'
import { Plus, Package, Pencil, Trash2 } from 'lucide-react'
import { AddProductModal } from '../components/AddProductModal'
import { StockAdjustmentModal } from '../components/StockAdjustmentModal'
import { CategoryManager } from '../components/CategoryManager'
import type { Product } from '@/domain/types'

export function ProductListPage() {
  const { t } = useTranslation()
  const { products, loading, searchQuery, setSearchQuery, reload } = useProducts()
  const [showAddModal, setShowAddModal] = useState(false)
  const [adjustingProduct, setAdjustingProduct] = useState<Product | null>(null)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            {t('nav.inventory')}
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {products.length} products
          </p>
        </div>
        <Button variant="primary" size="lg" onClick={() => setShowAddModal(true)}>
          <Plus size={20} />
          Add Product
        </Button>
      </div>

      <div className="flex gap-3">
        <div className="flex-1">
          <SearchBar
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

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
              No products yet
            </h3>
            <p className="mt-1 text-sm text-neutral-500">
              Add your first product to start selling
            </p>
            <Button variant="primary" className="mt-6" onClick={() => setShowAddModal(true)}>
              <Plus size={18} />
              Add Product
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
                <div onClick={() => setAdjustingProduct(product)} className="cursor-pointer">
                  <p className="text-sm text-neutral-500">Stock</p>
                  <p className={`text-lg font-bold ${
                    product.stock_qty <= product.low_stock_threshold
                      ? 'text-red-600'
                      : 'text-neutral-900 dark:text-neutral-100'
                  }`}>
                    {product.stock_qty}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-neutral-500">Price</p>
                  <p className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    ৳{product.selling_price}
                  </p>
                </div>
              </div>
              {product.stock_qty <= product.low_stock_threshold && (
                <Badge variant="danger" className="mt-2 w-full justify-center">
                  Low Stock
                </Badge>
              )}
            </Card>
          ))}
        </div>
      )}
      <AddProductModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={reload}
      />

      {/* Categories Section */}
      <div className="mt-8">
        <CategoryManager />
      </div>

      {adjustingProduct && (
        <StockAdjustmentModal
          open={!!adjustingProduct}
          onClose={() => setAdjustingProduct(null)}
          product={adjustingProduct}
          onSuccess={reload}
        />
      )}
    </div>
  )
}
