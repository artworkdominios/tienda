import { X, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../store/useCart'

interface Props {
  open: boolean
  onClose: () => void
}

export function CartDrawer({ open, onClose }: Props) {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart()
  const totalAmount = total()
  const navigate = useNavigate()

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-100">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} className="text-zinc-700" />
            <h2 className="text-sm font-semibold text-zinc-900">Carrito</h2>
            {items.length > 0 && (
              <span className="text-xs font-medium text-zinc-400">({items.length})</span>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-zinc-100 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-zinc-400 gap-3">
              <ShoppingBag size={40} className="opacity-20" />
              <p className="text-sm">Tu carrito está vacío</p>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-4">
                <img
                  src={product.images[0] ?? 'https://placehold.co/80x80/f4f4f5/a1a1aa?text=·'}
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded-xl bg-zinc-50 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-zinc-900 truncate">{product.name}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    ${product.price.toLocaleString('es-AR')}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="w-6 h-6 flex items-center justify-center rounded-full bg-zinc-100 hover:bg-zinc-200 transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-sm font-medium w-4 text-center">{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      disabled={quantity >= product.stock}
                      className="w-6 h-6 flex items-center justify-center rounded-full bg-zinc-100 hover:bg-zinc-200 transition-colors disabled:opacity-40"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => removeItem(product.id)}
                    className="text-zinc-300 hover:text-zinc-500 transition-colors"
                  >
                    <X size={14} />
                  </button>
                  <p className="text-sm font-semibold text-zinc-900">
                    ${(product.price * quantity).toLocaleString('es-AR')}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-zinc-100 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-500">Total</span>
              <span className="text-lg font-semibold text-zinc-900">
                ${totalAmount.toLocaleString('es-AR')}
              </span>
            </div>
            <button
              onClick={() => { onClose(); navigate('/checkout') }}
              className="w-full bg-zinc-900 text-white text-sm font-medium py-3.5 rounded-xl hover:bg-zinc-800 transition-colors"
            >
              Iniciar compra
            </button>
            <button
              onClick={clearCart}
              className="w-full text-xs text-zinc-400 hover:text-zinc-600 transition-colors py-1"
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
