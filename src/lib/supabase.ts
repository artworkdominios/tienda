import { createClient } from '@supabase/supabase-js'

// ── Replace these with your actual Supabase project credentials ───────────────
const SUPABASE_URL = 'https://your-project-id.supabase.co'
const SUPABASE_ANON_KEY = 'your-anon-key-here'
// ─────────────────────────────────────────────────────────────────────────────

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// ── Database table types ──────────────────────────────────────────────────────
export interface ProductRow {
  id: string
  name: string
  description: string | null
  price: number
  compare_price: number | null
  images: string[]
  stock: number
  category: string
  tags: string[] | null
  created_at: string
}

export interface ProfileRow {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  created_at: string
}
