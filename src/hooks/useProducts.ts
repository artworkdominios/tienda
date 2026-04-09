import { useEffect, useMemo, useState } from 'react'
import type { Product } from '../core/types'
import { fetchProducts } from '../services/adapter'

type SortKey = 'price-asc' | 'price-desc' | 'name'

export function useProducts(category: string | null = null) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<SortKey>('name')

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((e: unknown) => setError(e instanceof Error ? e.message : 'Error al cargar productos'))
      .finally(() => setLoading(false))
  }, [])

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))),
    [products]
  )

  const filtered = useMemo(() => {
    let result = products

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q))
      )
    }

    if (category) {
      result = result.filter((p) => p.category === category)
    }

    return result.sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      return a.name.localeCompare(b.name)
    })
  }, [products, search, category, sort])

  return {
    products,
    filtered,
    categories,
    loading,
    error,
    search,
    setSearch,
    sort,
    setSort,
  }
}
