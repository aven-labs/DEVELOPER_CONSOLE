import { useAuthStore } from '@/store/auth.store'
import { Mail, User as UserIcon } from 'lucide-react'

export function WelcomeCard() {
  const { user } = useAuthStore()

  return (
    <div className="bg-card border border-border rounded-xl p-8 space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Welcome to your Dashboard
        </h2>
        <p className="text-muted-foreground">
          You are successfully logged in and ready to get started.
        </p>
      </div>

      <div className="space-y-4 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <Mail className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Email Address</p>
            <p className="text-foreground font-medium">{user?.email}</p>
          </div>
        </div>

        {user?.user_metadata?.full_name && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <UserIcon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Full Name</p>
              <p className="text-foreground font-medium">
                {user.user_metadata.full_name}
              </p>
            </div>
          </div>
        )}

        {user?.email_verified && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Account Status</p>
              <p className="text-foreground font-medium">Email Verified</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

