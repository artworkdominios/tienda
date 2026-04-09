import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useUser } from '../store/useUser'
import { SITE_CONFIG } from '../core/config'

export function Login() {
  const navigate = useNavigate()
  const { signIn, signUp, loading } = useUser()

  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({ fullName: '', email: '', password: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setError(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const result =
      mode === 'login'
        ? await signIn(form.email, form.password)
        : await signUp(form.email, form.password, form.fullName)

    if (result.error) {
      setError(result.error.message)
    } else {
      navigate('/')
    }
  }

  const toggle = () => {
    setMode((m) => (m === 'login' ? 'register' : 'login'))
    setError(null)
  }

  return (
    <main className="min-h-[calc(100svh-56px)] flex items-center justify-center px-4 pb-28 sm:pb-0">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-10">
          <Link to="/" className="text-xs font-semibold text-zinc-400 uppercase tracking-widest hover:text-zinc-600 transition-colors">
            {SITE_CONFIG.name}
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 mt-4">
            {mode === 'login' ? 'Iniciá sesión' : 'Creá tu cuenta'}
          </h1>
          <p className="text-sm text-zinc-400 mt-1.5">
            {mode === 'login'
              ? 'Accedé a tu cuenta para continuar.'
              : 'Registrate para empezar a comprar.'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <Field
              label="Nombre completo"
              name="fullName"
              type="text"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Juan García"
              autoComplete="name"
            />
          )}

          <Field
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="juan@email.com"
            autoComplete="email"
          />

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-600">Contraseña</label>
            <div className="relative">
              <input
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                required
                minLength={6}
                className="w-full bg-[#f5f5f7] rounded-xl px-4 py-3 pr-11 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-300 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition-colors"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {mode === 'login' && (
            <div className="flex justify-end">
              <button type="button" className="text-xs text-zinc-400 hover:text-zinc-700 transition-colors">
                ¿Olvidaste tu contraseña?
              </button>
            </div>
          )}

          {error && (
            <p className="text-xs font-medium text-red-500 bg-red-50 px-4 py-3 rounded-xl">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-zinc-900 text-white text-sm font-semibold py-3.5 rounded-xl hover:bg-zinc-700 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {loading
              ? 'Cargando…'
              : mode === 'login'
              ? 'Iniciar sesión'
              : 'Crear cuenta'}
          </button>
        </form>

        {/* Toggle */}
        <p className="text-center text-sm text-zinc-500 mt-8">
          {mode === 'login' ? '¿No tenés cuenta?' : '¿Ya tenés cuenta?'}{' '}
          <button
            onClick={toggle}
            className="font-semibold text-zinc-900 hover:underline underline-offset-2 transition-colors"
          >
            {mode === 'login' ? 'Registrate' : 'Iniciá sesión'}
          </button>
        </p>
      </div>
    </main>
  )
}

interface FieldProps {
  label: string
  name: string
  type: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  autoComplete?: string
}

function Field({ label, name, type, value, onChange, placeholder, autoComplete }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-zinc-600">{label}</label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
        className="w-full bg-[#f5f5f7] rounded-xl px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-300 transition-all"
      />
    </div>
  )
}
