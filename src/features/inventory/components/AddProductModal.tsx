import { useState } from 'react'
import { Modal } from '@/shared/components/ui/Modal'
import { useToastStore } from '@/shared/components/ui/Toast'
import { productRepository } from '@/data/repositories/productRepository'
import { ProductForm } from './ProductForm'
import type { Product } from '@/domain/types'

interface AddProductModalProps {
  open: boolean
  onClose: () => void
  onSuccess: () => void
  product?: Product
  duplicateFrom?: Product
}

export function AddProductModal({ open, onClose, onSuccess, product, duplicateFrom }: AddProductModalProps) {
  const toast = useToastStore((s) => s.show)
  const [saving, setSaving] = useState(false)
  const isEdit = !!product

  const handleSave = async (data: any) => {
    setSaving(true)
    try {
      if (isEdit) {
        await productRepository.update(product.id!, data)
        toast('success', 'Product updated successfully')
      } else {
        await productRepository.create({
          ...data,
          store_id: 1,
        })
        toast('success', 'Product added successfully')
      }
      onSuccess()
      onClose()
    } catch (err) {
      console.error('AddProductModal error:', err)
      toast('error', isEdit ? 'Failed to update product' : 'Failed to add product')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? 'Edit Product' : 'Add Product'} size="lg">
      <div className="-mx-6 -mt-2 mb-5 h-1 bg-gradient-to-r from-brand-600 to-brand-400" />
      <ProductForm onSave={handleSave} onCancel={onClose} saving={saving} initial={product || duplicateFrom} isDuplicate={!!duplicateFrom} key={product?.id || (duplicateFrom ? `dup-${duplicateFrom.id}` : undefined)} />
    </Modal>
  )
}
