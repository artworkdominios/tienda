import { ShoppingBag, Plus } from 'lucide-react'
import type { Product } from '../core/types'
import { useCart } from '../store/useCart'

interface Props {
  product: Product
}

export function ProductCard({ product }: Props) {
  const addItem = useCart((s) => s.addItem)
  const cartItems = useCart((s) => s.items)
  const inCart = cartItems.some((i) => i.product.id === product.id)
  const outOfStock = product.stock === 0

  const discount =
    product.comparePrice && product.comparePrice > product.price
      ? Math.round((1 - product.price / product.comparePrice) * 100)
      : null

  return (
    <article className="group relative flex flex-col bg-[#f5f5f7] rounded-2xl overflow-hidden hover:shadow-md transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.images[0] ?? 'https://placehold.co/400x400/f5f5f7/a1a1aa?text=No+image'}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {discount && (
          <span className="absolute top-3 left-3 bg-black text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
            -{discount}%
          </span>
        )}

        {outOfStock && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center backdrop-blur-[2px]">
            <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-widest">Sin stock</span>
          </div>
        )}

        {!outOfStock && (
          <button
            onClick={(e) => { e.preventDefault(); addItem(product) }}
            aria-label="Agregar al carrito"
            className="absolute bottom-3 right-3 w-8 h-8 bg-white text-zinc-900 rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200 hover:bg-zinc-900 hover:text-white"
          >
            <Plus size={14} />
          </button>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 px-3 pt-2.5 pb-3 gap-2">
        <div className="flex-1">
          <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-medium leading-none">
            {product.category}
          </p>
          <h3 className="text-xs font-semibold text-zinc-900 mt-1 line-clamp-2 leading-snug">
            {product.name}
          </h3>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5 min-w-0">
            <span className="text-sm font-semibold text-zinc-900 truncate">
              ${product.price.toLocaleString('es-AR')}
            </span>
            {product.comparePrice && (
              <span className="text-[10px] text-zinc-400 line-through shrink-0">
                ${product.comparePrice.toLocaleString('es-AR')}
              </span>
            )}
          </div>

          <button
            onClick={(e) => { e.preventDefault(); addItem(product) }}
            disabled={outOfStock}
            className={`shrink-0 flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1.5 rounded-full transition-all duration-200 hover:scale-105 ${
              inCart
                ? 'bg-zinc-900 text-white'
                : outOfStock
                ? 'bg-zinc-200 text-zinc-400 cursor-not-allowed hover:scale-100'
                : 'bg-white text-zinc-700 hover:bg-zinc-900 hover:text-white shadow-sm'
            }`}
          >
            <ShoppingBag size={11} />
            {inCart ? 'En carrito' : 'Agregar'}
          </button>
        </div>
      </div>
    </article>
  )
}
