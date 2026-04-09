export const SITE_CONFIG = {
  name: 'GST STORE',
  tagline: 'La mejor tienda de Argentina 🇦🇷',
  description: 'Todo lo que necesitás, en un solo lugar.',
  currency: {
    code: 'ARS',
    symbol: '$',
    locale: 'es-AR',
  },
  contact: {
    email: 'hola@gststore.com.ar',
    phone: '+54 11 2345-6789',
    whatsapp: '5491123456789',
    whatsappMessage: 'Hola! Tengo una consulta sobre un producto.',
  },
  address: {
    street: 'Av. Libertador 6000, Piso 4',
    city: 'Buenos Aires',
    province: 'CABA',
    country: 'Argentina',
    zip: 'C1426AAZ',
  },
  social: {
    instagram: 'https://instagram.com/gststore',
    facebook: 'https://facebook.com/gststore',
    tiktok: 'https://tiktok.com/@gststore',
    twitter: 'https://twitter.com/gststore',
  },
  shipping: {
    freeThreshold: 50000,
    defaultCost: 2500,
    estimatedDays: '3-5 días hábiles',
  },
  meta: {
    title: 'GST STORE — Moda y accesorios',
    favicon: '/favicon.svg',
  },
} as const

export type SiteConfig = typeof SITE_CONFIG
