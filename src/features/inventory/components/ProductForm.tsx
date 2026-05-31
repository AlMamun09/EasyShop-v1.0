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
          {initial ? t('common.save') : 'Add Product'}
        </Button>
      </div>
    </form>
  )
}
