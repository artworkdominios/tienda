import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, Check } from 'lucide-react'
import { useCart } from '../store/useCart'
import { SITE_CONFIG } from '../core/config'

export function Checkout() {
  const { items, total, clearCart } = useCart()
  const totalAmount = total()
  const navigate = useNavigate()

  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    card: '',
    expiry: '',
    cvv: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    clearCart()
  }

  if (submitted) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-24 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
          <Check size={28} className="text-emerald-600" />
        </div>
        <h1 className="text-2xl font-semibold text-zinc-900 mb-2">¡Pedido confirmado!</h1>
        <p className="text-zinc-500 text-sm mb-2 max-w-xs">
          Te enviaremos los detalles a tu correo electrónico.
        </p>
        <p className="text-zinc-400 text-xs mb-8">
          Consultas:{' '}
          <a href={`mailto:${SITE_CONFIG.contact.email}`} className="underline underline-offset-2 hover:text-zinc-600">
            {SITE_CONFIG.contact.email}
          </a>
        </p>
        <button
          onClick={() => navigate('/')}
          className="text-sm font-medium text-zinc-900 underline underline-offset-4"
        >
          Seguir comprando
        </button>
      </main>
    )
  }

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-16">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 transition-colors mb-10"
      >
        <ChevronLeft size={14} />
        Volver
      </button>

      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 mb-2">Checkout</h1>
      <p className="text-xs text-zinc-400 mb-12">{SITE_CONFIG.name} · {SITE_CONFIG.address.city}, {SITE_CONFIG.address.country}</p>

      {items.length === 0 ? (
        <div className="flex flex-col items-center py-24 text-zinc-400 gap-4">
          <p className="text-sm">Tu carrito está vacío.</p>
          <Link to="/" className="text-sm font-medium text-zinc-900 underline underline-offset-4">
            Ver productos
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form fields */}
            <div className="lg:col-span-3 space-y-10">
              {/* Contact */}
              <fieldset className="space-y-4">
                <legend className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4">
                  Contacto
                </legend>
                <Field label="Nombre completo" name="name" value={form.name} onChange={handleChange} placeholder="Juan García" />
                <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="juan@email.com" />
              </fieldset>

              {/* Shipping */}
              <fieldset className="space-y-4">
                <legend className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4">
                  Envío
                </legend>
                <Field label="Dirección" name="address" value={form.address} onChange={handleChange} placeholder={SITE_CONFIG.address.street} />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Ciudad" name="city" value={form.city} onChange={handleChange} placeholder={SITE_CONFIG.address.city} />
                  <Field label="Código postal" name="zip" value={form.zip} onChange={handleChange} placeholder={SITE_CONFIG.address.zip} />
                </div>
              </fieldset>

              {/* Payment */}
              <fieldset className="space-y-4">
                <legend className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4">
                  Pago
                </legend>
                <Field label="Número de tarjeta" name="card" value={form.card} onChange={handleChange} placeholder="1234 5678 9012 3456" maxLength={19} />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Vencimiento" name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM/AA" maxLength={5} />
                  <Field label="CVV" name="cvv" value={form.cvv} onChange={handleChange} placeholder="123" maxLength={4} />
                </div>
              </fieldset>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-2">
              <div className="sticky top-20 bg-zinc-50 rounded-2xl p-6">
                <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-5">
                  Resumen
                </h2>

                <div className="space-y-3 mb-6">
                  {items.map(({ product, quantity }) => (
                    <div key={product.id} className="flex items-center gap-3">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-11 h-11 rounded-xl object-cover bg-white shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-zinc-900 truncate">{product.name}</p>
                        <p className="text-xs text-zinc-400">x{quantity}</p>
                      </div>
                      <p className="text-xs font-semibold text-zinc-900 shrink-0">
                        ${(product.price * quantity).toLocaleString('es-AR')}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-zinc-200 pt-4 mb-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-zinc-500">Subtotal</span>
                    <span className="text-sm font-medium text-zinc-900">
                      {SITE_CONFIG.currency.symbol}{totalAmount.toLocaleString(SITE_CONFIG.currency.locale)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-zinc-500">Envío</span>
                    <span className="text-sm font-medium text-zinc-900">
                      {totalAmount >= SITE_CONFIG.shipping.freeThreshold
                        ? 'Gratis'
                        : `${SITE_CONFIG.currency.symbol}${SITE_CONFIG.shipping.defaultCost.toLocaleString(SITE_CONFIG.currency.locale)}`}
                    </span>
                  </div>
                  {totalAmount < SITE_CONFIG.shipping.freeThreshold && (
                    <p className="text-[11px] text-zinc-400 mt-1">
                      Envío gratis a partir de {SITE_CONFIG.currency.symbol}{SITE_CONFIG.shipping.freeThreshold.toLocaleString(SITE_CONFIG.currency.locale)}
                    </p>
                  )}
                </div>
                <div className="border-t border-zinc-200 pt-3 mb-6 flex items-center justify-between">
                  <span className="text-sm font-semibold text-zinc-900">Total</span>
                  <span className="text-lg font-semibold text-zinc-900">
                    {SITE_CONFIG.currency.symbol}{(totalAmount < SITE_CONFIG.shipping.freeThreshold
                      ? totalAmount + SITE_CONFIG.shipping.defaultCost
                      : totalAmount
                    ).toLocaleString(SITE_CONFIG.currency.locale)}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-zinc-900 text-white text-sm font-semibold py-4 rounded-xl hover:bg-zinc-700 active:scale-[0.98] transition-all duration-200"
                >
                  Confirmar pedido
                </button>
              </div>
            </div>
          </div>
        </form>
      )}
    </main>
  )
}

interface FieldProps {
  label: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  type?: string
  maxLength?: number
}

function Field({ label, name, value, onChange, placeholder, type = 'text', maxLength }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={name} className="text-xs font-medium text-zinc-600">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        required
        className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-400 transition-colors"
      />
    </div>
  )
}
