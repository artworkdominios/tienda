import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, Product } from '../core/types'

interface CartState {
  items: CartItem[]
  activeCategory: string
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  total: () => number
  itemCount: () => number
  setActiveCategory: (category: string) => void
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      activeCategory: 'all',

      setActiveCategory: (category) => set({ activeCategory: category }),

      addItem: (product, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.product.id === product.id)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id
                  ? { ...i, quantity: Math.min(i.quantity + quantity, product.stock) }
                  : i
              ),
            }
          }
          return { items: [...state.items, { product, quantity: Math.min(quantity, product.stock) }] }
        }),

      removeItem: (productId) =>
        set((state) => ({ items: state.items.filter((i) => i.product.id !== productId) })),

      updateQuantity: (productId, quantity) =>
        set((state) => {
          if (quantity <= 0) return { items: state.items.filter((i) => i.product.id !== productId) }
          return {
            items: state.items.map((i) =>
              i.product.id === productId ? { ...i, quantity } : i
            ),
          }
        }),

      clearCart: () => set({ items: [] }),

      total: () =>
        get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),

      itemCount: () =>
        get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'ecommerce-cart', partialize: (s) => ({ items: s.items }) }
  )
)
