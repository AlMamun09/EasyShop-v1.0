import { useState, useEffect, useCallback } from 'react'
import { productRepository } from '@/data/repositories/productRepository'
import type { Product } from '@/domain/types'

const DEFAULT_STORE_ID = 1

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  const loadProducts = useCallback(async () => {
    setLoading(true)
    try {
      const data = searchQuery
        ? await productRepository.search(searchQuery, DEFAULT_STORE_ID)
        : await productRepository.getAll(DEFAULT_STORE_ID)
      setProducts(data)
    } finally {
      setLoading(false)
    }
  }, [searchQuery])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  return { products, loading, searchQuery, setSearchQuery, reload: loadProducts }
}
