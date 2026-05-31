import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Card, CardTitle } from '@/shared/components/ui/Card'
import { Button } from '@/shared/components/ui/Button'
import { Input } from '@/shared/components/ui/Input'
import { categoryRepository } from '@/data/repositories/categoryRepository'
import { useToastStore } from '@/shared/components/ui/Toast'
import { FolderTree, Plus, Trash2, ChevronRight } from 'lucide-react'
import type { Category } from '@/domain/types'

export function CategoryManager() {
  useTranslation()
  const toast = useToastStore((s) => s.show)
  const [categories, setCategories] = useState<Category[]>([])
  const [newNameEn, setNewNameEn] = useState('')
  const [newNameBn, setNewNameBn] = useState('')

  const load = async () => {
    const data = await categoryRepository.getAll()
    setCategories(data)
  }

  useEffect(() => { load() }, [])

  const handleAdd = async () => {
    if (!newNameEn.trim()) return
    await categoryRepository.create({ name_en: newNameEn, name_bn: newNameBn, parent_id: undefined })
    toast('success', 'Category added')
    setNewNameEn('')
    setNewNameBn('')
    load()
  }

  const handleDelete = async (id: number) => {
    await categoryRepository.softDelete(id)
    toast('success', 'Category deleted')
    load()
  }

  return (
    <Card padding="lg">
      <div className="flex items-center gap-2 mb-4">
        <FolderTree className="size-5 text-neutral-500" />
        <CardTitle>Categories</CardTitle>
      </div>

      <div className="flex gap-2 mb-4">
        <Input
          placeholder="Name (English)"
          value={newNameEn}
          onChange={(e) => setNewNameEn(e.target.value)}
          className="flex-1"
        />
        <Input
          placeholder="নাম (বাংলা)"
          value={newNameBn}
          onChange={(e) => setNewNameBn(e.target.value)}
          className="flex-1"
        />
        <Button variant="primary" onClick={handleAdd} disabled={!newNameEn.trim()}>
          <Plus size={18} />
        </Button>
      </div>

      <div className="space-y-1">
        {categories.length === 0 ? (
          <p className="py-8 text-center text-sm text-neutral-400">
            No categories yet
          </p>
        ) : (
          categories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800/50"
            >
              <div className="flex items-center gap-2">
                <ChevronRight size={14} className="text-neutral-400" />
                <span className="font-medium text-neutral-700 dark:text-neutral-300">
                  {cat.name_en}
                </span>
                {cat.name_bn && (
                  <span className="text-sm text-neutral-400">({cat.name_bn})</span>
                )}
              </div>
              <button
                onClick={() => handleDelete(cat.id!)}
                className="rounded p-1 text-neutral-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 cursor-pointer"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))
        )}
      </div>
    </Card>
  )
}
