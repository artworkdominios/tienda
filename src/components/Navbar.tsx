import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ShoppingBag, Search } from 'lucide-react'
import { useCart } from '../store/useCart'
import { CartDrawer } from './CartDrawer'
import { fetchProducts } from '../services/adapter'
import { SITE_CONFIG } from '../core/config'

export function Navbar() {
  const [cartOpen, setCartOpen] = useState(false)
  const [categories, setCategories] = useState<string[]>([])
  const itemCount = useCart((s) => s.itemCount())
  const activeCategory = useCart((s) => s.activeCategory)
  const setActiveCategory = useCart((s) => s.setActiveCategory)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    fetchProducts().then((products) => {
      setCategories(Array.from(new Set(products.map((p) => p.category))))
    })
  }, [])

  return (
    <>
      {/* Desktop navbar only */}
      <header className="hidden sm:block sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-zinc-100/80">
        <div className="max-w-7xl mx-auto px-6 h-14 grid grid-cols-3 items-center">
          {/* Left — categories */}
          <nav className="flex items-center gap-5">
            {categories.slice(0, 4).map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat)
                  if (location.pathname !== '/') navigate('/')
                }}
                className={`text-[11px] font-medium uppercase tracking-widest transition-colors duration-150 ${
                  activeCategory === cat ? 'text-zinc-900' : 'text-zinc-400 hover:text-zinc-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </nav>

          {/* Center — logo */}
          <div className="flex justify-center">
            <Link
              to="/"
              className="text-sm font-semibold tracking-tight text-zinc-900 hover:text-zinc-500 transition-colors duration-150"
            >
              {SITE_CONFIG.name}
            </Link>
          </div>

          {/* Right — icons */}
          <div className="flex items-center justify-end gap-4">
            <button
              onClick={() => navigate('/')}
              className="text-zinc-500 hover:text-zinc-900 transition-colors duration-150"
              aria-label="Buscar"
            >
              <Search size={17} strokeWidth={1.8} />
            </button>

            <button
              onClick={() => setCartOpen(true)}
              aria-label="Abrir carrito"
              className="relative text-zinc-700 hover:text-zinc-900 transition-colors duration-150"
            >
              <ShoppingBag size={17} strokeWidth={1.8} />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-zinc-900 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile top bar — logo only */}
      <header className="sm:hidden sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-zinc-100/80">
        <div className="h-12 flex items-center justify-center px-4">
          <Link
            to="/"
            className="text-sm font-semibold tracking-tight text-zinc-900"
          >
            {SITE_CONFIG.name}
          </Link>
        </div>
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
