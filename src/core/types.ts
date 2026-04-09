export type Provider = 'local' | 'emidica' | 'dropar'

export interface Product {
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

export interface CartItem {
  product: Product
  quantity: number
}

export interface Cart {
  items: CartItem[]
  total: number
  itemCount: number
}
