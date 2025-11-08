import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/auth.store'
import { signupSchema, type SignupFormData } from '@/lib/validations/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { useState } from 'react'
import { User, Mail, Lock, ArrowRight } from 'lucide-react'
import { staticConfig } from '@/config/static'

export function Signup() {
  const navigate = useNavigate()
  const { signup, loginWithX, loading, user } = useAuthStore()
  const [error, setError] = useState<string | null>(null)

  const form = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: '',
      password: '',
      fullName: '',
    },
  })

  const onSubmit = async (data: SignupFormData) => {
    try {
      setError(null)
      const signedUpUser = await signup(data.email, data.password, data.fullName)
      // Check if email verification is required
      if (signedUpUser && !signedUpUser.email_verified) {
        navigate('/verify-email')
      } else {
        navigate('/dashboard')
      }
    } catch (err: any) {
      setError(err.message || 'Failed to sign up')
    }
  }

  const handleXLogin = async () => {
    try {
      setError(null)
      await loginWithX()
    } catch (err: any) {
      setError(err.message || 'Failed to login with X')
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="w-full max-w-md space-y-8 px-8 py-12">
        <div className="text-center space-y-2">
          <h1 className="text-5xl text-foreground">Create Account</h1>
          <p className="text-foreground/50">
            Sign up to get started with your workspace
          </p>
        </div>

        {error && (
          <div className="p-4 text-sm text-destructive bg-muted border border-border rounded-lg">
            {error}
          </div>
        )}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Full Name
                  </FormLabel>
                  <FormControl>
                    <Input 
                      type="text" 
                      placeholder="John Doe" 
                      className="bg-muted border-border text-foreground placeholder:text-muted-foreground h-12 rounded-lg"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email Address
                  </FormLabel>
                  <FormControl>
                    <Input 
                      type="email" 
                      placeholder="you@example.com" 
                      className="bg-muted border-border text-foreground placeholder:text-muted-foreground h-12 rounded-lg"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Password
                  </FormLabel>
                  <FormControl>
                    <Input 
                      type="password" 
                      placeholder="********" 
                      className="bg-muted border-border text-foreground placeholder:text-muted-foreground h-12 rounded-lg"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              className="w-full h-12 rounded-lg text-base font-medium" 
              disabled={loading}
            >
              {loading ? 'Creating account...' : (
                <>
                  Sign Up
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </Button>
          </form>
        </Form>

        <Button
          type="button"
          variant="outline"
          className="w-full h-12 rounded-lg border-border bg-muted hover:bg-muted/80 text-foreground transition-colors"
          onClick={handleXLogin}
          disabled={loading}
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          Continue with X
        </Button>

        <div className="text-center space-y-4">
          <div className="space-y-2">
            <p className="text-sm text-foreground/50">Already have an account?</p>
            <Button
              type="button"
              variant="outline"
              className="w-full h-12 rounded-lg border-border bg-muted hover:bg-muted/80 text-foreground transition-colors"
              onClick={() => navigate('/login')}
            >
              Sign In
            </Button>
          </div>
        </div>

        <div className="text-center space-y-1 pt-4">
          <p className="text-xs text-muted-foreground">
            By signing up, you agree to our{' '}
            <Link 
              to="/terms" 
              className="text-primary hover:text-accent transition-colors underline"
            >
              Terms of Service
            </Link>
          </p>
          <p className="text-xs text-muted-foreground">
            Version {staticConfig.version} • © {new Date().getFullYear()} {staticConfig.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}

