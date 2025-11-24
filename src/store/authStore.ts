import { create } from 'zustand'

interface AuthState {
  token: string | null
  user: any
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem('token'),
  user: null,
  
  login: async (email: string, password: string) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    const data = await response.json()
    if (data.token) {
      localStorage.setItem('token', data.token)
      set({ token: data.token, user: data.user })
    }
  },
  
  signup: async (email: string, password: string, name: string) => {
    const response = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name })
    })
    const data = await response.json()
    if (data.token) {
      localStorage.setItem('token', data.token)
      set({ token: data.token, user: data.user })
    }
  },
  
  logout: () => {
    localStorage.removeItem('token')
    set({ token: null, user: null })
  }
}))
