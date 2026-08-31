import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  _id: string
  name: string
  email: string
  role: 'user' | 'admin'
}

interface AuthState {
  user: User | null
  checkAuth: () => Promise<void>
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
}

async function parseError(response: Response, fallback: string) {
  try {
    const data = await response.json()
    return data.error || fallback
  } catch {
    return fallback
  }
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,

      checkAuth: async () => {
        try {
          const response = await fetch('/api/auth/me', { credentials: 'include' })
          if (!response.ok) throw new Error()
          const data = await response.json()
          set({ user: data.user })
        } catch {
          set({ user: null })
        }
      },

      login: async (email: string, password: string) => {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ email, password })
        })
        if (!response.ok) {
          throw new Error(await parseError(response, 'Login failed'))
        }
        const data = await response.json()
        set({ user: data.user })
      },

      signup: async (email: string, password: string, name: string) => {
        const response = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ email, password, name })
        })
        if (!response.ok) {
          throw new Error(await parseError(response, 'Signup failed'))
        }
        const data = await response.json()
        set({ user: data.user })
      },

      logout: async () => {
        await fetch('/api/auth/logout', {
          method: 'POST',
          credentials: 'include'
        })
        set({ user: null })
      },
    }),
    {
      name: 'auth-storage',
    }
  )
)
