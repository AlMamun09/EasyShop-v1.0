import { useState, useEffect } from 'react'
import { Modal } from '@/shared/components/ui/Modal'
import { db } from '@/data/db'
import type { Product, StockAdjustment } from '@/domain/types'

interface StockAdjustmentHistoryModalProps {
  open: boolean
  onClose: () => void
  product: Product
}

const reasonLabels: Record<string, string> = {
  opening_stock: 'Opening Stock',
  purchase: 'Purchase Received',
  damage: 'Damaged / Expired',
  loss: 'Lost / Missing',
  return: 'Customer Return',
  correction: 'Count Correction',
}

export function StockAdjustmentHistoryModal({ open, onClose, product }: StockAdjustmentHistoryModalProps) {
  const [adjustments, setAdjustments] = useState<StockAdjustment[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!open || !product.id) return
    setLoading(true)
    db.stock_adjustments
      .where('product_id')
      .equals(product.id)
      .sortBy('created_at')
      .then((items) => {
        setAdjustments(items.reverse())
      })
      .catch((err) => console.error('History query failed:', err))
      .finally(() => setLoading(false))
  }, [open, product.id])

  return (
    <Modal open={open} onClose={onClose} title={`Stock History: ${product.name_en}`} size="lg">
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="size-6 animate-spin rounded-full border-4 border-brand-200 border-t-brand-700" />
        </div>
      ) : adjustments.length === 0 ? (
        <div className="py-12 text-center text-sm text-neutral-500">No stock adjustments recorded yet.</div>
      ) : (
        <div className="max-h-96 overflow-y-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-neutral-200 text-left text-[10px] font-semibold uppercase tracking-wider text-neutral-400 dark:border-neutral-700">
                <th className="px-3 py-2">Date</th>
                <th className="px-3 py-2">Change</th>
                <th className="px-3 py-2">Reason</th>
                <th className="px-3 py-2">Note</th>
              </tr>
            </thead>
            <tbody>
              {adjustments.map((adj) => (
                <tr key={adj.id} className="border-b border-neutral-100 dark:border-neutral-800">
                  <td className="px-3 py-2 text-neutral-500">{new Date(adj.created_at).toLocaleDateString()}</td>
                  <td className={`px-3 py-2 font-semibold ${adj.qty_change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {adj.qty_change >= 0 ? '+' : ''}{adj.qty_change}
                  </td>
                  <td className="px-3 py-2 text-neutral-700 dark:text-neutral-300">{reasonLabels[adj.reason] || adj.reason}</td>
                  <td className="px-3 py-2 text-neutral-400">{adj.note || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Modal>
  )
}
