import { supabase } from '@/lib/supabase'
import type { SignupData, LoginData, User } from '@/types'

export class AuthService {
  async signup(data: SignupData) {
    const { email, password, fullName } = data
    
    const { data: authData, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    })

    if (error) throw error

    return {
      user: authData.user ? this.transformUser(authData.user) : null,
      session: authData.session,
    }
  }

  async login(data: LoginData) {
    const { email, password } = data

    const { data: authData, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error

    return {
      user: authData.user ? this.transformUser(authData.user) : null,
      session: authData.session,
    }
  }

  async loginWithX() {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'twitter',
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    })

    if (error) throw error

    return data
  }

  async logout() {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }

  async getCurrentUser(): Promise<User | null> {
    const { data: { user } } = await supabase.auth.getUser()
    return user ? this.transformUser(user) : null
  }

  async getSession() {
    const { data: { session } } = await supabase.auth.getSession()
    return session
  }

  async resendVerificationEmail(email: string) {
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
    })
    if (error) throw error
  }

  async checkEmailVerification(): Promise<boolean> {
    const { data: { user } } = await supabase.auth.getUser()
    return user?.email_confirmed_at !== null && user?.email_confirmed_at !== undefined
  }

  onAuthStateChange(callback: (user: User | null) => void) {
    return supabase.auth.onAuthStateChange((_event, session) => {
      callback(session?.user ? this.transformUser(session.user) : null)
    })
  }

  private transformUser(user: any): User {
    return {
      id: user.id,
      email: user.email || '',
      email_verified: user.email_confirmed_at !== null && user.email_confirmed_at !== undefined,
      user_metadata: user.user_metadata,
    }
  }
}

export const authService = new AuthService()

