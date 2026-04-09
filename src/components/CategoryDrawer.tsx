import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { X } from 'lucide-react'
import { fetchProducts } from '../services/adapter'
import { useCart } from '../store/useCart'

interface Props {
  open: boolean
  onClose: () => void
}

export function CategoryDrawer({ open, onClose }: Props) {
  const [categories, setCategories] = useState<string[]>([])
  const navigate = useNavigate()
  const location = useLocation()
  const setActiveCategory = useCart((s) => s.setActiveCategory)
  const activeCategory = useCart((s) => s.activeCategory)

  useEffect(() => {
    fetchProducts().then((products) => {
      setCategories(Array.from(new Set(products.map((p) => p.category))))
    })
  }, [])

  const handleSelect = (cat: string) => {
    setActiveCategory(cat)
    if (location.pathname !== '/') navigate('/')
    onClose()
  }

  const handleAll = () => {
    setActiveCategory('all')
    if (location.pathname !== '/') navigate('/')
    onClose()
  }

  return (
    <>
      <div
        onClick={onClose}
        className={`sm:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      <div
        className={`sm:hidden fixed bottom-0 inset-x-0 z-50 bg-white rounded-t-3xl shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <h2 className="text-sm font-semibold text-zinc-900">Categorías</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-zinc-100 hover:bg-zinc-200 transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        <div className="px-4 pb-8 space-y-1">
          <button
            onClick={handleAll}
            className={`w-full text-left px-4 py-3.5 rounded-xl text-sm font-medium transition-colors ${
              activeCategory === 'all' ? 'bg-zinc-900 text-white' : 'text-zinc-700 hover:bg-[#f5f5f7]'
            }`}
          >
            Todo
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleSelect(cat)}
              className={`w-full text-left px-4 py-3.5 rounded-xl text-sm font-medium transition-colors ${
                activeCategory === cat ? 'bg-zinc-900 text-white' : 'text-zinc-700 hover:bg-[#f5f5f7]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
