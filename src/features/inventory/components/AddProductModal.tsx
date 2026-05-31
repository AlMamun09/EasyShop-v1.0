import { useState } from 'react'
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
  const [saving, setSaving] = useState(false)

  const handleSave = async (data: any) => {
    setSaving(true)
    try {
      await productRepository.create({
        ...data,
        store_id: 1,
      })
      toast('success', 'Product added successfully')
      onSuccess()
      onClose()
    } catch {
      toast('error', 'Failed to add product')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Add Product">
      <ProductForm onSave={handleSave} onCancel={onClose} saving={saving} />
    </Modal>
  )
}
