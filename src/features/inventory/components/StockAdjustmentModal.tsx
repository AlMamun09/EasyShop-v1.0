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
