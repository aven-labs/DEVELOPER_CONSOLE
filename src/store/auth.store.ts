import { create } from 'zustand'
import { authService } from '@/services/auth'
import type { User, AuthState } from '@/types'

interface AuthStore extends AuthState {
  setUser: (user: User | null) => void
  setLoading: (loading: boolean) => void
  initialize: () => Promise<void>
  signup: (email: string, password: string, fullName?: string) => Promise<User | null>
  login: (email: string, password: string) => Promise<User | null>
  loginWithX: () => Promise<void>
  logout: () => Promise<void>
  resendVerificationEmail: (email: string) => Promise<void>
  checkEmailVerification: () => Promise<boolean>
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  loading: true,
  initialized: false,

  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ loading }),

  initialize: async () => {
    try {
      set({ loading: true })
      const user = await authService.getCurrentUser()
      set({ user, loading: false, initialized: true })

      // Listen for auth state changes
      authService.onAuthStateChange((user) => {
        set({ user })
      })
    } catch (error) {
      console.error('Error initializing auth:', error)
      set({ loading: false, initialized: true })
    }
  },

  signup: async (email: string, password: string, fullName?: string) => {
    try {
      set({ loading: true })
      const { user } = await authService.signup({ email, password, fullName })
      set({ user, loading: false })
      return user
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  login: async (email: string, password: string) => {
    try {
      set({ loading: true })
      const { user } = await authService.login({ email, password })
      set({ user, loading: false })
      return user
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  loginWithX: async () => {
    try {
      set({ loading: true })
      await authService.loginWithX()
      // Note: User will be set via onAuthStateChange after redirect
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  logout: async () => {
    try {
      set({ loading: true })
      await authService.logout()
      set({ user: null, loading: false })
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  resendVerificationEmail: async (email: string) => {
    try {
      set({ loading: true })
      await authService.resendVerificationEmail(email)
      set({ loading: false })
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  checkEmailVerification: async () => {
    try {
      const isVerified = await authService.checkEmailVerification()
      // Update user in store if verification status changed
      const currentUser = get().user
      if (currentUser) {
        set({ user: { ...currentUser, email_verified: isVerified } })
      }
      return isVerified
    } catch (error) {
      console.error('Error checking email verification:', error)
      return false
    }
  },
}))

