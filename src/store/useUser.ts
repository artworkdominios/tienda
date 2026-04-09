import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, Session, AuthError } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'

interface AuthResult {
  error: AuthError | null
}

interface UserState {
  user: User | null
  session: Session | null
  loading: boolean

  signUp: (email: string, password: string, fullName?: string) => Promise<AuthResult>
  signIn: (email: string, password: string) => Promise<AuthResult>
  signOut: () => Promise<void>
  refreshSession: () => Promise<void>
}

export const useUser = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      session: null,
      loading: false,

      signUp: async (email, password, fullName) => {
        set({ loading: true })
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName ?? '' },
          },
        })
        set({ user: data.user ?? null, session: data.session ?? null, loading: false })
        return { error }
      },

      signIn: async (email, password) => {
        set({ loading: true })
        const { data, error } = await supabase.auth.signInWithPassword({ email, password })
        set({ user: data.user ?? null, session: data.session ?? null, loading: false })
        return { error }
      },

      signOut: async () => {
        set({ loading: true })
        await supabase.auth.signOut()
        set({ user: null, session: null, loading: false })
      },

      refreshSession: async () => {
        const { data } = await supabase.auth.getSession()
        set({ user: data.session?.user ?? null, session: data.session ?? null })
      },
    }),
    {
      name: 'ecommerce-user',
      partialize: (state) => ({ user: state.user, session: state.session }),
    }
  )
)
