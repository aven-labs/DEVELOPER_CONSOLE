export interface User {
  id: string
  email: string
  email_verified?: boolean
  user_metadata?: {
    full_name?: string
    avatar_url?: string
  }
}

export interface AuthState {
  user: User | null
  loading: boolean
  initialized: boolean
}

export interface SignupData {
  email: string
  password: string
  fullName?: string
}

export interface LoginData {
  email: string
  password: string
}

