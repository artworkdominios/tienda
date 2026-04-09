import { Link } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useProducts } from '../hooks/useProducts'
import { CategoryFilter } from '../components/CategoryFilter'
import { ProductCard } from '../components/ProductCard'
import { useCart } from '../store/useCart'

export function Home() {
  const activeCategory = useCart((s) => s.activeCategory)
  const setActiveCategory = useCart((s) => s.setActiveCategory)

  const {
    filtered,
    categories,
    loading,
    error,
    search,
    setSearch,
    sort,
    setSort,
  } = useProducts(activeCategory === 'all' ? null : activeCategory)

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-28 sm:pb-0">
      {/* Hero */}
      <section className="pt-16 pb-10">
        <p className="text-xs font-medium text-zinc-400 uppercase tracking-widest mb-3">
          La mejor tienda de Argentina! 🇦🇷
        </p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-900 leading-tight max-w-lg">
          Todo lo que necesitás,<br />en un solo lugar.
        </h1>
      </section>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Buscar productos…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-zinc-200 rounded-xl outline-none focus:border-zinc-400 transition-colors placeholder:text-zinc-400"
          />
        </div>

        <div className="relative shrink-0">
          <SlidersHorizontal size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="pl-8 pr-4 py-2.5 text-xs font-medium bg-white border border-zinc-200 rounded-xl outline-none focus:border-zinc-400 text-zinc-700 cursor-pointer appearance-none"
          >
            <option value="name">Nombre</option>
            <option value="price-asc">Menor precio</option>
            <option value="price-desc">Mayor precio</option>
          </select>
        </div>
      </div>

      {/* Category filter */}
      <div className="mb-8">
        <CategoryFilter
          categories={categories}
          active={activeCategory === 'all' ? null : activeCategory}
          onChange={(cat) => setActiveCategory(cat ?? 'all')}
        />
      </div>

      {/* Count */}
      {!loading && !error && (
        <p className="text-xs text-zinc-400 mb-5 font-medium">
          {filtered.length} {filtered.length === 1 ? 'producto' : 'productos'}
        </p>
      )}

      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-2xl bg-zinc-100 animate-pulse" />
          ))}
        </div>
      )}

      {error && (
        <div className="flex flex-col items-center justify-center py-24 text-zinc-400">
          <p className="text-sm">{error}</p>
        </div>
      )}

      {!loading && !error && (
        <>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-zinc-400">
              <Search size={32} className="mb-3 opacity-30" />
              <p className="text-sm">Sin resultados{search ? ` para "${search}"` : ''}.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 pb-24">
              {filtered.map((product) => (
                <Link key={product.id} to={`/product/${product.id}`} className="block">
                  <ProductCard product={product} />
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  )
}
