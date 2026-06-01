import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Modal } from '@/shared/components/ui/Modal'
import { Input } from '@/shared/components/ui/Input'
import { Dropdown } from '@/shared/components/ui/Dropdown'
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
  { value: 'opening_stock', label: 'Opening Stock', subtitle: 'Initial stock entry' },
  { value: 'purchase', label: 'Purchase Received', subtitle: 'New stock from supplier' },
  { value: 'damage', label: 'Damaged / Expired', subtitle: 'Removing damaged items' },
  { value: 'loss', label: 'Lost / Missing', subtitle: 'Stock discrepancy found' },
  { value: 'return', label: 'Customer Return', subtitle: 'Items returned by customer' },
  { value: 'correction', label: 'Count Correction', subtitle: 'Manual stock adjustment' },
]

export function StockAdjustmentModal({ open, onClose, product, onSuccess }: StockAdjustmentModalProps) {
  const { t } = useTranslation()
  const toast = useToastStore((s) => s.show)
  const [newStock, setNewStock] = useState<number | ''>('')
  const [reason, setReason] = useState('correction')
  const [note, setNote] = useState('')
  const [saving, setSaving] = useState(false)

  const currentStock = product.stock_qty
  const qtyChange = newStock === '' ? 0 : newStock - currentStock

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (newStock === '') {
      toast('warning', 'Please enter the new stock count')
      return
    }
    if (qtyChange === 0) {
      toast('warning', 'New stock is the same as current — no change needed')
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
      toast('success', `Stock updated from ${currentStock} to ${newStock} (${qtyChange > 0 ? '+' : ''}${qtyChange})`)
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
          <p className="text-2xl font-bold">{currentStock}</p>
        </div>

        <Input
          label="New Stock Count"
          type="number"
          min="0"
          value={newStock}
          onChange={(e) => setNewStock(e.target.value === '' ? '' : Number(e.target.value))}
          placeholder="Enter the new quantity"
          required
        />

        {newStock !== '' && qtyChange !== 0 && (
          <p className={`text-xs font-medium ${qtyChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
            Will {qtyChange > 0 ? 'add' : 'remove'} {Math.abs(qtyChange)} unit{Math.abs(qtyChange) !== 1 ? 's' : ''}
          </p>
        )}

        <Dropdown
          label="Reason"
          value={reason}
          onChange={setReason}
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
