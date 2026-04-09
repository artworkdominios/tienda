import { useEffect, useState } from 'react'
import { fetchProducts } from '../services/adapter'
import type { Product } from '../core/types'

export type StockStatus = 'out' | 'low' | 'available'

export function getStockStatus(stock: number): StockStatus {
  if (stock === 0) return 'out'
  if (stock <= 5) return 'low'
  return 'available'
}

export function clampQuantity(qty: number, stock: number): number {
  return Math.max(1, Math.min(qty, stock))
}

export function useProduct(id: string | undefined) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    setLoading(true)
    setQuantity(1)
    fetchProducts()
      .then((products) => setProduct(products.find((p) => p.id === id) ?? null))
      .finally(() => setLoading(false))
  }, [id])

  const increment = () => {
    if (!product) return
    setQuantity((q) => clampQuantity(q + 1, product.stock))
  }

  const decrement = () => setQuantity((q) => Math.max(1, q - 1))

  const stockStatus = product ? getStockStatus(product.stock) : 'out'

  return { product, loading, quantity, increment, decrement, stockStatus }
}
