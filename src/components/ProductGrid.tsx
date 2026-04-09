import { Link } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useProducts } from '../hooks/useProducts'
import { useCart } from '../store/useCart'
import { ProductCard } from './ProductCard'

const SORT_LABELS = {
  'name': 'Nombre',
  'price-asc': 'Menor precio',
  'price-desc': 'Mayor precio',
} as const

export function ProductGrid() {
  const activeCategory = useCart((s) => s.activeCategory)
  const setActiveCategory = useCart((s) => s.setActiveCategory)

  const { filtered, categories, search, setSearch, sort, setSort } = useProducts(
    activeCategory === 'all' ? null : activeCategory
  )

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Buscar productos…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-zinc-200 rounded-xl outline-none focus:border-zinc-400 transition-colors placeholder:text-zinc-400"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-0.5 sm:pb-0 shrink-0">
          <button
            onClick={() => setActiveCategory('all')}
            className={`whitespace-nowrap text-xs font-medium px-3.5 py-2.5 rounded-xl transition-all ${
              activeCategory === 'all'
                ? 'bg-zinc-900 text-white'
                : 'bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-400'
            }`}
          >
            Todo
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(activeCategory === cat ? 'all' : cat)}
              className={`whitespace-nowrap text-xs font-medium px-3.5 py-2.5 rounded-xl transition-all ${
                activeCategory === cat
                  ? 'bg-zinc-900 text-white'
                  : 'bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative shrink-0">
          <SlidersHorizontal size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="pl-8 pr-3 py-2.5 text-xs font-medium bg-white border border-zinc-200 rounded-xl outline-none focus:border-zinc-400 text-zinc-700 cursor-pointer appearance-none"
          >
            {Object.entries(SORT_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-xs text-zinc-400 mb-5 font-medium">
        {filtered.length} {filtered.length === 1 ? 'producto' : 'productos'}
      </p>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-zinc-400">
          <Search size={32} className="mb-3 opacity-40" />
          <p className="text-sm">Sin resultados para "{search}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`} className="block">
              <ProductCard product={product} />
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
