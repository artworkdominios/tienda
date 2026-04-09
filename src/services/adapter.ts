import type { Product, Provider } from '../core/types'
import { supabase } from '../lib/supabase'
import type { ProductRow } from '../lib/supabase'

// ── Local raw shape ──────────────────────────────────────────────────────────
interface LocalRaw {
  id: string | number
  name: string
  description?: string
  price: number
  compare_price?: number
  images: string[]
  stock: number
  category: string
  tags?: string[]
}

// ── Emidica raw shape ────────────────────────────────────────────────────────
interface EmedicaRaw {
  sku: string
  title: string
  body_html?: string
  variants: Array<{ price: string; compare_at_price?: string; inventory_quantity: number }>
  images: Array<{ src: string }>
  product_type: string
  tags: string
}

// ── DropAR raw shape ─────────────────────────────────────────────────────────
interface DropARRaw {
  _id: string
  producto: string
  descripcion?: string
  precio: number
  precio_tachado?: number
  fotos: string[]
  inventario: number
  tipo: string
  etiquetas?: string[]
}

// ── JSON product shape (matches /public/data/products.json) ──────────────────
interface JsonProduct {
  id: string
  name: string
  description: string
  price: number
  comparePrice?: number
  images: string[]
  provider: Provider
  stock: number
  category: string
  tags: string[]
}

// ── Mappers ──────────────────────────────────────────────────────────────────
function fromLocal(raw: LocalRaw): Product {
  return {
    id: `local-${raw.id}`,
    name: raw.name,
    description: raw.description ?? '',
    price: raw.price,
    comparePrice: raw.compare_price,
    images: raw.images,
    provider: 'local',
    stock: raw.stock,
    category: raw.category,
    tags: raw.tags ?? [],
  }
}

function fromEmidica(raw: EmedicaRaw): Product {
  const variant = raw.variants[0]
  return {
    id: `emidica-${raw.sku}`,
    name: raw.title,
    description: raw.body_html?.replace(/<[^>]*>/g, '') ?? '',
    price: parseFloat(variant.price),
    comparePrice: variant.compare_at_price ? parseFloat(variant.compare_at_price) : undefined,
    images: raw.images.map((img) => img.src),
    provider: 'emidica',
    stock: variant.inventory_quantity,
    category: raw.product_type,
    tags: raw.tags ? raw.tags.split(',').map((t) => t.trim()) : [],
  }
}

function fromDropAR(raw: DropARRaw): Product {
  return {
    id: `dropar-${raw._id}`,
    name: raw.producto,
    description: raw.descripcion ?? '',
    price: raw.precio,
    comparePrice: raw.precio_tachado,
    images: raw.fotos,
    provider: 'dropar',
    stock: raw.inventario,
    category: raw.tipo,
    tags: raw.etiquetas ?? [],
  }
}

// ── fetchProducts ────────────────────────────────────────────────────────────
export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch('/data/products.json')
  if (!res.ok) throw new Error(`Failed to load products: ${res.status}`)
  const data: JsonProduct[] = await res.json()
  return data.map((p) => ({
    id: p.id,
    name: p.name,
    description: p.description,
    price: p.price,
    comparePrice: p.comparePrice,
    images: p.images,
    provider: p.provider,
    stock: p.stock,
    category: p.category,
    tags: p.tags,
  }))
}

// ── fetchOwnProducts (Supabase) ───────────────────────────────────────────────
export async function fetchOwnProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)

  return (data as ProductRow[]).map((row) =>
    fromLocal({
      id: row.id,
      name: row.name,
      description: row.description ?? undefined,
      price: row.price,
      compare_price: row.compare_price ?? undefined,
      images: row.images,
      stock: row.stock,
      category: row.category,
      tags: row.tags ?? [],
    })
  )
}

// ── Public API ───────────────────────────────────────────────────────────────
export const adapter = {
  fromLocal: (items: LocalRaw[]): Product[] => items.map(fromLocal),
  fromEmidica: (items: EmedicaRaw[]): Product[] => items.map(fromEmidica),
  fromDropAR: (items: DropARRaw[]): Product[] => items.map(fromDropAR),
  merge: (...catalogs: Product[][]): Product[] => catalogs.flat(),
}

export type { LocalRaw, EmedicaRaw, DropARRaw, Provider }
