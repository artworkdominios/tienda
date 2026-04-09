interface Props {
  categories: string[]
  active: string | null
  onChange: (cat: string | null) => void
}

export function CategoryFilter({ categories, active, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange(null)}
        className={`px-5 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-200 hover:scale-105 ${
          !active
            ? 'bg-zinc-900 text-white shadow-sm'
            : 'bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900'
        }`}
      >
        Todo
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat === active ? null : cat)}
          className={`px-5 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-200 hover:scale-105 ${
            active === cat
              ? 'bg-zinc-900 text-white shadow-sm'
              : 'bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
