import { Trash2, AlertTriangle } from 'lucide-react'
import { Modal } from './Modal'
import { Button } from './Button'

interface ConfirmModalProps {
  open: boolean
  onClose: () => void
  onConfirm: () => Promise<void>
  title: string
  message: string
  confirmLabel?: string
  loading?: boolean
  variant?: 'danger' | 'warning'
}

const iconConfig = {
  danger: {
    Icon: Trash2,
    outer: 'bg-red-50 ring-8 ring-red-50/50 dark:bg-red-950 dark:ring-red-950/50',
    inner: 'text-red-600 dark:text-red-400',
    btn: 'danger' as const,
  },
  warning: {
    Icon: AlertTriangle,
    outer: 'bg-amber-50 ring-8 ring-amber-50/50 dark:bg-amber-950 dark:ring-amber-950/50',
    inner: 'text-amber-600 dark:text-amber-400',
    btn: 'primary' as const,
  },
}

export function ConfirmModal({
  open, onClose, onConfirm, title, message,
  confirmLabel = 'Delete', loading = false, variant = 'danger',
}: ConfirmModalProps) {
  const { Icon, outer, inner, btn } = iconConfig[variant]

  return (
    <Modal open={open} onClose={loading ? () => {} : onClose} title="" size="sm">
      <div className="flex flex-col items-center gap-4 px-2 pb-2 pt-1 text-center">
        <div className={`flex size-12 items-center justify-center rounded-full ${outer}`}>
          <Icon size={22} className={inner} />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-[15px] font-semibold text-neutral-900 dark:text-neutral-100">{title}</h3>
          <p className="max-w-[260px] text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">{message}</p>
        </div>
        <div className="mt-1 flex w-full gap-2.5">
          <Button variant="ghost" className="flex-1 border border-neutral-200 dark:border-neutral-700" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button variant={btn} className="flex-1" size="sm" loading={loading} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
