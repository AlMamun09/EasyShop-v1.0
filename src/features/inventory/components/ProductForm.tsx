import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'
import { Dropdown } from '@/shared/components/ui/Dropdown'
import { DateInput } from '@/shared/components/ui/DateInput'
import { ImageInput } from '@/shared/components/ui/ImageInput'
import type { Product } from '@/domain/types'
import { useCategories } from '../hooks/useCategories'
import { Package, DollarSign, FolderTree, ChevronDown, PackageOpen, Weight, Scale, Droplets, FlaskConical, Box, Layers, Hash } from 'lucide-react'

function generateSku(name: string): string {
  const prefix = name
    .replace(/[^a-zA-Z0-9]/g, '')
    .slice(0, 3)
    .toUpperCase()
  if (!prefix) return ''
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `${prefix}-${rand}`
}

interface ProductFormData {
  name_en: string
  name_bn: string
  sku: string
  barcode: string | undefined
  brand: string
  unit: string
  category_id: number | undefined
  cost_price: number | ''
  selling_price: number | ''
  stock_qty: number | ''
  low_stock_threshold: number
  expiry_date: string
  image_data: string
  tags: string
}

interface ProductFormProps {
  initial?: Product
  onSave: (data: ProductFormData) => Promise<void>
  onCancel: () => void
  saving?: boolean
  isDuplicate?: boolean
}

const unitIcon = (value: string) => {
  switch (value) {
    case 'pcs': return <PackageOpen size={16} />
    case 'kg': return <Weight size={16} />
    case 'g': return <Scale size={16} />
    case 'l': return <Droplets size={16} />
    case 'ml': return <FlaskConical size={16} />
    case 'box': return <Box size={16} />
    case 'pack': return <Layers size={16} />
    case 'dozen': return <Hash size={16} />
    default: return <PackageOpen size={16} />
  }
}

const units = [
  { value: 'pcs', label: 'Piece (পিস)', subtitle: 'Individual items', icon: unitIcon('pcs') },
  { value: 'kg', label: 'Kilogram (কেজি)', subtitle: 'Weight', icon: unitIcon('kg') },
  { value: 'g', label: 'Gram (গ্রাম)', subtitle: 'Small weight', icon: unitIcon('g') },
  { value: 'l', label: 'Liter (লিটার)', subtitle: 'Volume', icon: unitIcon('l') },
  { value: 'ml', label: 'Milliliter (মি.লি)', subtitle: 'Small volume', icon: unitIcon('ml') },
  { value: 'box', label: 'Box (বক্স)', subtitle: 'Container quantity', icon: unitIcon('box') },
  { value: 'pack', label: 'Pack (প্যাকেট)', subtitle: 'Pre-packed quantity', icon: unitIcon('pack') },
  { value: 'dozen', label: 'Dozen (ডজন)', subtitle: '12 pieces', icon: unitIcon('dozen') },
]

function SectionToggle({
  icon: Icon,
  title,
  open,
  onToggle,
  children,
}: {
  icon: typeof Package
  title: string
  open: boolean
  onToggle: () => void
  children: React.ReactNode
}) {
  return (
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-700 overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-3 bg-neutral-50 px-4 py-3 text-left transition-colors hover:bg-neutral-100 dark:bg-neutral-800/50 dark:hover:bg-neutral-800 cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded-lg bg-white dark:bg-neutral-900 shadow-sm">
            <Icon size={16} className="text-brand-600 dark:text-brand-400" />
          </div>
          <span className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">{title}</span>
        </div>
        <ChevronDown
          size={18}
          className={`text-neutral-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && <div className="px-4 py-4">{children}</div>}
    </div>
  )
}

export function ProductForm({ initial, onSave, onCancel, saving, isDuplicate }: ProductFormProps) {
  const { t } = useTranslation()
  const { categories } = useCategories()
  const [section1, setSection1] = useState(true)
  const [section2, setSection2] = useState(true)
  const [section3, setSection3] = useState(false)

  const isEditing = !!initial && !isDuplicate

  const [form, setForm] = useState<ProductFormData>({
    name_en: initial?.name_en || '',
    name_bn: initial?.name_bn || '',
    sku: initial?.sku || '',
    barcode: initial?.barcode || '',
    brand: initial?.brand || '',
    unit: initial?.unit || 'pcs',
    category_id: initial?.category_id,
    cost_price: initial?.cost_price ?? '',
    selling_price: initial?.selling_price ?? '',
    stock_qty: initial?.stock_qty ?? '',
    low_stock_threshold: initial?.low_stock_threshold ?? 10,
    expiry_date: initial?.expiry_date || '',
    image_data: initial?.image_data || '',
    tags: initial?.tags || '',
  })

  // Auto-generate SKU on mount and when name changes (create mode only)
  useEffect(() => {
    if (isEditing) return
    const name = form.name_en.trim()
    setForm((prev) => ({ ...prev, sku: generateSku(name || `PRD-${Date.now()}`) }))
  }, [form.name_en, isEditing])

  const update = (field: keyof ProductFormData, value: string | number | '' | undefined) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await onSave({
      ...form,
      cost_price: form.cost_price || 0,
      selling_price: form.selling_price || 0,
      stock_qty: form.stock_qty || 0,
      barcode: form.barcode || undefined,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Section 1: Basic Info (always open) */}
      <SectionToggle
        icon={Package}
        title="Basic Information"
        open={section1}
        onToggle={() => setSection1(!section1)}
      >
        <div className="space-y-4">
          <div className="flex justify-center">
            <ImageInput
              value={form.image_data}
              onChange={(v) => update('image_data', v)}
            />
          </div>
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
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {isEditing && (
              <div className="relative">
                <Input
                  label="SKU"
                  value={form.sku}
                  disabled
                />
              </div>
            )}
            <div className="relative">
              <Input
                label="Barcode"
                value={form.barcode}
                onChange={(e) => update('barcode', e.target.value)}
                placeholder="Scan or enter barcode"
              />
            </div>
          </div>
        </div>
      </SectionToggle>

      {/* Section 2: Pricing & Stock */}
      <SectionToggle
        icon={DollarSign}
        title="Pricing & Stock"
        open={section2}
        onToggle={() => setSection2(!section2)}
      >
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <Input
              label="Cost Price (৳) *"
              type="number"
              min="0"
              step="0.01"
              value={form.cost_price}
              onChange={(e) => update('cost_price', e.target.value === '' ? '' : Number(e.target.value))}
              placeholder="e.g. 500"
              required
            />
            <Input
              label="Selling Price (৳) *"
              type="number"
              min="0"
              step="0.01"
              value={form.selling_price}
              onChange={(e) => update('selling_price', e.target.value === '' ? '' : Number(e.target.value))}
              placeholder="e.g. 750"
              required
            />
            <Input
              label="Stock Quantity *"
              type="number"
              min="0"
              value={form.stock_qty}
              onChange={(e) => update('stock_qty', e.target.value === '' ? '' : Number(e.target.value))}
              placeholder="e.g. 100"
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
          <p className="text-xs text-neutral-400 -mt-2">
            You'll be notified when stock drops below this number
          </p>
        </div>
      </SectionToggle>

      {/* Section 3: Organization (collapsed by default) */}
      <SectionToggle
        icon={FolderTree}
        title="Organization & More"
        open={section3}
        onToggle={() => setSection3(!section3)}
      >
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Brand"
              value={form.brand}
              onChange={(e) => update('brand', e.target.value)}
              placeholder="e.g. Unilever, Square"
            />
            <Dropdown
              label="Unit *"
              value={form.unit}
              onChange={(v) => update('unit', v)}
              options={units}
            />
          </div>
          <Input
            label="Tags"
            value={form.tags}
            onChange={(e) => update('tags', e.target.value)}
            placeholder="e.g. organic, imported, seasonal"
          />
          <p className="text-xs text-neutral-400 -mt-3">Comma-separated tags for filtering</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Dropdown
              label="Category"
              value={form.category_id?.toString() || ''}
              onChange={(v) => update('category_id', v ? Number(v) : undefined)}
              options={[
                { value: '', label: 'No category', subtitle: 'Uncategorized item' },
                ...categories.map((c) => ({
                  value: c.id!.toString(),
                  label: c.name_en,
                  subtitle: c.name_bn,
                })),
              ]}
            />
            <DateInput
              label="Expiry Date"
              value={form.expiry_date}
              onChange={(v) => update('expiry_date', v)}
            />
          </div>
        </div>
      </SectionToggle>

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
