import { useState } from 'react'
import { Modal } from '@/shared/components/ui/Modal'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'
import { useToastStore } from '@/shared/components/ui/Toast'
import { categoryRepository } from '@/data/repositories/categoryRepository'

interface AddCategoryModalProps {
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

export function AddCategoryModal({ open, onClose, onSuccess }: AddCategoryModalProps) {
  const toast = useToastStore((s) => s.show)
  const [nameEn, setNameEn] = useState('')
  const [nameBn, setNameBn] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!nameEn.trim()) return
    setSaving(true)
    try {
      await categoryRepository.create({ name_en: nameEn, name_bn: nameBn, parent_id: undefined })
      toast('success', 'Category added')
      onSuccess()
      onClose()
      setNameEn('')
      setNameBn('')
    } catch {
      toast('error', 'Failed to add category')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Add Category">
      <form onSubmit={handleSave} className="space-y-4">
        <Input
          label="Name (English) *"
          value={nameEn}
          onChange={(e) => setNameEn(e.target.value)}
          required
        />
        <Input
          label="Name (বাংলা)"
          value={nameBn}
          onChange={(e) => setNameBn(e.target.value)}
        />
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={saving} disabled={!nameEn.trim()}>
            Add Category
          </Button>
        </div>
      </form>
    </Modal>
  )
}
