import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/store/auth.store'
import { Button } from '@/components/ui/button'
import { Mail, CheckCircle, ArrowRight } from 'lucide-react'
import { staticConfig } from '@/config/static'

export function VerifyEmail() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, resendVerificationEmail, checkEmailVerification, loading } = useAuthStore()
  const [resendLoading, setResendLoading] = useState(false)
  const [resendSuccess, setResendSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isVerified, setIsVerified] = useState(false)
  
  // Get email from navigation state (if coming from login error)
  const emailFromState = (location.state as any)?.email
  const displayEmail = user?.email || emailFromState || ''

  useEffect(() => {
    // Check if email is verified periodically
    const checkVerification = async () => {
      if (user && !user.email_verified) {
        const verified = await checkEmailVerification()
        if (verified) {
          setIsVerified(true)
          // Redirect to dashboard after a short delay
          setTimeout(() => {
            navigate('/dashboard')
          }, 2000)
        }
      } else if (user?.email_verified) {
        navigate('/dashboard')
      }
    }

    checkVerification()
    const interval = setInterval(checkVerification, 3000) // Check every 3 seconds

    return () => clearInterval(interval)
  }, [user, checkEmailVerification, navigate])

  useEffect(() => {
    // Redirect if no user and no email from state
    if (!user && !emailFromState) {
      navigate('/login')
    }
  }, [user, emailFromState, navigate])

  const handleResend = async () => {
    const emailToUse = user?.email || emailFromState
    if (!emailToUse) return

    try {
      setResendLoading(true)
      setError(null)
      setResendSuccess(false)
      await resendVerificationEmail(emailToUse)
      setResendSuccess(true)
      setTimeout(() => setResendSuccess(false), 5000)
    } catch (err: any) {
      setError(err.message || 'Failed to resend verification email')
    } finally {
      setResendLoading(false)
    }
  }

  if (!user && !emailFromState) {
    return null
  }

  if (isVerified) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="w-full max-w-md space-y-8 px-8 py-12">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <CheckCircle className="w-16 h-16 text-primary" />
            </div>
            <h1 className="text-5xl text-foreground">Email Verified!</h1>
            <p className="text-foreground/50">
              Your email has been successfully verified. Redirecting you to your dashboard...
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="w-full max-w-md space-y-8 px-8 py-12">
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
              <Mail className="w-10 h-10 text-primary" />
            </div>
          </div>
          <h1 className="text-5xl text-foreground">Verify Your Email</h1>
          <p className="text-foreground/50">
            We've sent a verification link to
          </p>
          <p className="text-foreground font-medium">{displayEmail}</p>
        </div>

        {error && (
          <div className="p-4 text-sm text-destructive bg-muted border border-border rounded-lg">
            {error}
          </div>
        )}

        {resendSuccess && (
          <div className="p-4 text-sm text-primary bg-muted border border-primary/20 rounded-lg">
            Verification email sent! Please check your inbox.
          </div>
        )}

        <div className="space-y-6">
          <div className="bg-muted border border-border rounded-lg p-6 space-y-4">
            <h2 className="text-lg font-medium text-foreground">What's next?</h2>
            <ol className="space-y-3 text-sm text-foreground/70 list-decimal list-inside">
              <li>Check your email inbox for the verification link</li>
              <li>Click on the verification link in the email</li>
              <li>You'll be automatically redirected to your dashboard</li>
            </ol>
          </div>

          <Button
            type="button"
            variant="outline"
            className="w-full h-12 rounded-lg border-border bg-muted hover:bg-muted/80 text-foreground transition-colors"
            onClick={handleResend}
            disabled={resendLoading || loading}
          >
            {resendLoading ? 'Sending...' : 'Resend Verification Email'}
          </Button>

          <div className="text-center">
            <Button
              type="button"
              variant="ghost"
              className="text-foreground/50 hover:text-foreground"
              onClick={() => navigate('/login')}
            >
              Back to Login
            </Button>
          </div>
        </div>

        <div className="text-center space-y-1 pt-4">
          <p className="text-xs text-muted-foreground">
            Didn't receive the email? Check your spam folder or try resending.
          </p>
          <p className="text-xs text-muted-foreground">
            Version {staticConfig.version} • © {new Date().getFullYear()} {staticConfig.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}

