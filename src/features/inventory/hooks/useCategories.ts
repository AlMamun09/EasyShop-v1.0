import { useState, useEffect } from 'react'
import { categoryRepository } from '@/data/repositories/categoryRepository'
import type { Category } from '@/domain/types'

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    categoryRepository.getAll().then(setCategories)
  }, [])

  return { categories }
}
