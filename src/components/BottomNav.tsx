import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Grid2x2, ShoppingBag, User } from 'lucide-react'
import { useCart } from '../store/useCart'
import { useUser } from '../store/useUser'
import { CategoryDrawer } from './CategoryDrawer'

export function BottomNav() {
  const { pathname } = useLocation()
  const itemCount = useCart((s) => s.itemCount())
  const user = useUser((s) => s.user)
  const [catOpen, setCatOpen] = useState(false)

  const accountPath = user ? '/account' : '/login'

  const active = (path: string) => pathname === path

  return (
    <>
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-40 pb-safe">
        <div className="mx-3 mb-3 bg-white/90 backdrop-blur-xl rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-white/60">
          <div className="grid grid-cols-4 h-16">
            {/* Inicio */}
            <Link
              to="/"
              className={`flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
                active('/') ? 'text-zinc-900' : 'text-zinc-400 hover:text-zinc-600'
              }`}
            >
              <Home size={20} strokeWidth={active('/') ? 2.5 : 1.8} />
              <span className="text-[10px] font-medium">Inicio</span>
            </Link>

            {/* Categorías */}
            <button
              onClick={() => setCatOpen(true)}
              className="flex flex-col items-center justify-center gap-1 text-zinc-400 hover:text-zinc-600 transition-all duration-200"
            >
              <Grid2x2 size={20} strokeWidth={1.8} />
              <span className="text-[10px] font-medium">Categorías</span>
            </button>

            {/* Carrito */}
            <Link
              to="/cart"
              className={`flex flex-col items-center justify-center gap-1 transition-all duration-200 relative ${
                active('/cart') ? 'text-zinc-900' : 'text-zinc-400 hover:text-zinc-600'
              }`}
            >
              <div className="relative">
                <ShoppingBag size={20} strokeWidth={active('/cart') ? 2.5 : 1.8} />
                {itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 w-4 h-4 bg-zinc-900 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium">Carrito</span>
            </Link>

            {/* Mi Cuenta */}
            <Link
              to={accountPath}
              className={`flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
                active(accountPath) ? 'text-zinc-900' : 'text-zinc-400 hover:text-zinc-600'
              }`}
            >
              <User size={20} strokeWidth={active('/account') ? 2.5 : 1.8} />
              <span className="text-[10px] font-medium">Mi cuenta</span>
            </Link>
          </div>
        </div>
      </nav>

      <CategoryDrawer open={catOpen} onClose={() => setCatOpen(false)} />
    </>
  )
}
