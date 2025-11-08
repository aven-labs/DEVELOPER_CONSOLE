import { Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/auth.store'

interface PrivateRouteProps {
  children: React.ReactNode
}

export function PrivateRoute({ children }: PrivateRouteProps) {
  const { user, loading, initialized } = useAuthStore()

  if (!initialized || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  // Check if email verification is required
  // Note: Supabase may require email verification based on project settings
  // If email_verified is false, redirect to verify-email page
  if (user.email_verified === false) {
    return <Navigate to="/verify-email" replace />
  }

  return <>{children}</>
}

