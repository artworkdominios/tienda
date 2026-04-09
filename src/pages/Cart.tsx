import { Link, useNavigate } from 'react-router-dom'
import { Minus, Plus, X, ShoppingBag } from 'lucide-react'
import { useCart } from '../store/useCart'

export function Cart() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart()
  const totalAmount = total()
  const navigate = useNavigate()

  if (items.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-24 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-full bg-[#f5f5f7] flex items-center justify-center mb-6">
          <ShoppingBag size={24} className="text-zinc-400" />
        </div>
        <h1 className="text-xl font-semibold text-zinc-900 mb-2">Tu carrito está vacío</h1>
        <p className="text-zinc-500 text-sm mb-8">Agregá productos para comenzar tu compra.</p>
        <Link
          to="/"
          className="px-6 py-3 bg-zinc-900 text-white text-sm font-semibold rounded-xl hover:bg-zinc-700 hover:scale-105 transition-all duration-200"
        >
          Ver productos
        </Link>
      </main>
    )
  }

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-16 pb-28 sm:pb-16">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 mb-10">Tu carrito</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Items */}
        <div className="lg:col-span-3 space-y-4">
          {items.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="flex gap-4 bg-white border border-zinc-100 rounded-2xl p-4 hover:border-zinc-200 transition-colors"
            >
              <Link to={`/product/${product.id}`} className="shrink-0">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#f5f5f7]">
                  <img
                    src={product.images[0] ?? 'https://placehold.co/80x80/f5f5f7/a1a1aa?text=·'}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>

              <div className="flex-1 min-w-0">
                <p className="text-xs text-zinc-400 uppercase tracking-widest font-medium mb-0.5">
                  {product.category}
                </p>
                <Link to={`/product/${product.id}`}>
                  <p className="text-sm font-semibold text-zinc-900 truncate hover:text-zinc-600 transition-colors">
                    {product.name}
                  </p>
                </Link>

                <div className="flex items-center gap-2 mt-3">
                  <button
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-full bg-[#f5f5f7] hover:bg-zinc-200 hover:scale-105 transition-all duration-200"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="text-sm font-semibold w-5 text-center text-zinc-900">{quantity}</span>
                  <button
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    disabled={quantity >= product.stock}
                    className="w-7 h-7 flex items-center justify-center rounded-full bg-[#f5f5f7] hover:bg-zinc-200 hover:scale-105 transition-all duration-200 disabled:opacity-30 disabled:hover:scale-100"
                  >
                    <Plus size={12} />
                  </button>
                </div>
              </div>

              <div className="flex flex-col items-end justify-between shrink-0">
                <button
                  onClick={() => removeItem(product.id)}
                  className="text-zinc-300 hover:text-zinc-600 hover:scale-110 transition-all duration-200"
                >
                  <X size={15} />
                </button>
                <p className="text-sm font-semibold text-zinc-900">
                  ${(product.price * quantity).toLocaleString('es-AR')}
                </p>
              </div>
            </div>
          ))}

          <button
            onClick={clearCart}
            className="text-xs text-zinc-400 hover:text-zinc-600 transition-colors mt-2"
          >
            Vaciar carrito
          </button>
        </div>

        {/* Summary */}
        <div className="lg:col-span-2">
          <div className="sticky top-20 bg-[#f5f5f7] rounded-2xl p-6">
            <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-5">
              Resumen
            </h2>

            <div className="space-y-2 mb-5">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex justify-between text-xs text-zinc-600">
                  <span className="truncate mr-2">{product.name} <span className="text-zinc-400">×{quantity}</span></span>
                  <span className="shrink-0 font-medium">${(product.price * quantity).toLocaleString('es-AR')}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-zinc-200 pt-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-500">Total</span>
                <span className="text-xl font-semibold text-zinc-900">
                  ${totalAmount.toLocaleString('es-AR')}
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 mt-1">Envío calculado en el checkout</p>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-zinc-900 text-white text-sm font-semibold py-4 rounded-xl hover:bg-zinc-700 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              Finalizar Pedido
            </button>

            <Link
              to="/"
              className="block text-center text-xs text-zinc-400 hover:text-zinc-600 transition-colors mt-4"
            >
              Seguir comprando
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
