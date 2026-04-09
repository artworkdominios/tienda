import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ChevronLeft, ShoppingBag, Check, Minus, Plus } from 'lucide-react'
import { useCart } from '../store/useCart'
import { useProduct } from '../hooks/useProduct'

export function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const { product, loading, quantity, increment, decrement, stockStatus } = useProduct(id)

  const addItem = useCart((s) => s.addItem)
  const cartItems = useCart((s) => s.items)
  const inCart = cartItems.some((i) => i.product.id === product?.id)

  const [activeImage, setActiveImage] = useState(0)
  const [added, setAdded] = useState(false)

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        <div className="aspect-square rounded-3xl bg-zinc-100 animate-pulse" />
        <div className="space-y-4 pt-4">
          <div className="h-3 w-20 bg-zinc-100 animate-pulse rounded-full" />
          <div className="h-8 w-3/4 bg-zinc-100 animate-pulse rounded-xl" />
          <div className="h-4 w-full bg-zinc-100 animate-pulse rounded-full" />
          <div className="h-4 w-2/3 bg-zinc-100 animate-pulse rounded-full" />
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="text-zinc-400 text-sm mb-6">Producto no encontrado.</p>
        <Link to="/" className="text-sm font-medium text-zinc-900 underline underline-offset-4">
          Volver al catálogo
        </Link>
      </div>
    )
  }

  const discount =
    product.comparePrice && product.comparePrice > product.price
      ? Math.round((1 - product.price / product.comparePrice) * 100)
      : null

  const handleAdd = () => {
    addItem(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const stockLabel = () => {
    if (stockStatus === 'out') return null
    if (stockStatus === 'low') return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-500 bg-orange-50 px-3 py-1.5 rounded-full">
        <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
        ¡Últimas {product.stock} unidades!
      </span>
    )
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        En stock
      </span>
    )
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-16 pb-28 sm:pb-16">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 transition-colors hover:scale-105 mb-10"
      >
        <ChevronLeft size={14} />
        Volver
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Images */}
        <div className="space-y-3">
          <div className="aspect-square rounded-3xl overflow-hidden bg-[#f5f5f7]">
            <img
              src={product.images[activeImage] ?? 'https://placehold.co/800x800/f5f5f7/a1a1aa?text=No+image'}
              alt={product.name}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all duration-200 hover:scale-105 ${
                    activeImage === i ? 'border-zinc-900' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-widest mb-3">
            {product.category}
          </p>

          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900 leading-tight mb-4">
            {product.name}
          </h1>

          <p className="text-zinc-500 text-sm leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-semibold text-zinc-900">
              ${product.price.toLocaleString('es-AR')}
            </span>
            {product.comparePrice && (
              <span className="text-base text-zinc-400 line-through">
                ${product.comparePrice.toLocaleString('es-AR')}
              </span>
            )}
            {discount && (
              <span className="text-xs font-semibold bg-zinc-900 text-white px-2 py-0.5 rounded-full">
                -{discount}%
              </span>
            )}
          </div>

          {/* Stock badge */}
          <div className="mb-6">{stockLabel()}</div>

          {/* Tags */}
          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-8">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-medium text-zinc-500 bg-[#f5f5f7] px-2.5 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Quantity selector */}
          {stockStatus !== 'out' && (
            <div className="flex items-center gap-4 mb-6">
              <span className="text-xs font-medium text-zinc-500 uppercase tracking-widest">Cantidad</span>
              <div className="flex items-center gap-3 bg-[#f5f5f7] rounded-xl px-2 py-1.5">
                <button
                  onClick={decrement}
                  disabled={quantity <= 1}
                  className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white transition-all duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <Minus size={13} />
                </button>
                <span className="text-sm font-semibold text-zinc-900 w-5 text-center tabular-nums">
                  {quantity}
                </span>
                <button
                  onClick={increment}
                  disabled={quantity >= product.stock}
                  className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white transition-all duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <Plus size={13} />
                </button>
              </div>
              <span className="text-xs text-zinc-400">
                ${(product.price * quantity).toLocaleString('es-AR')} total
              </span>
            </div>
          )}

          {/* CTAs */}
          <div className="flex flex-col gap-3 mt-auto">
            <button
              onClick={handleAdd}
              disabled={stockStatus === 'out'}
              className={`flex items-center justify-center gap-2 w-full py-4 rounded-2xl text-sm font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
                stockStatus === 'out'
                  ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed hover:scale-100'
                  : added
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-900 text-white hover:bg-zinc-700'
              }`}
            >
              {stockStatus === 'out' ? (
                'Agotado'
              ) : added ? (
                <><Check size={16} /> Agregado al carrito</>
              ) : (
                <><ShoppingBag size={16} /> {inCart ? 'Agregar otra vez' : 'Agregar al carrito'}</>
              )}
            </button>

            <Link
              to="/cart"
              className="flex items-center justify-center w-full py-4 rounded-2xl text-sm font-semibold border border-zinc-200 text-zinc-700 hover:border-zinc-400 hover:scale-[1.02] transition-all duration-200 active:scale-[0.98]"
            >
              Ver carrito
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
