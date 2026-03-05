'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import FadeInSection from '@/components/fade-in-section'
import { useSignin } from '@/hooks/auth/use-signin'
import { toast } from '@/hooks/use-toast'
import { setAuthToken, setEmailVerified } from '@/lib/api/axios'

const featureHighlights = [
  {
    title: 'Unified Wallets',
    description: 'All your balances in one place, with instant top-ups and exports.',
  },
  {
    title: 'Smart Cards',
    description: 'Create virtual cards for teams, vendors, or recurring payments.',
  },
  {
    title: 'Live Controls',
    description: 'Freeze, limit, or rotate cards in seconds right from the dashboard.',
  },
]

const trustSignals = [
  { label: 'PCI-ready', value: 'Tiered security' },
  { label: '99.9%', value: 'Uptime target' },
  { label: '24/7', value: 'Priority support' },
]

type SigninFormValues = {
  email: string
  password: string
}

export default function SignInPage() {
  const router = useRouter()
  const signin = useSignin()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SigninFormValues>({
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = handleSubmit((values) => {
    signin.mutate(
      {
        email: values.email,
        password: values.password,
      },
      {
        onSuccess: (data) => {
          const isEmailVerified = Boolean(data.user?.isEmailVerified)
          if (!isEmailVerified) {
            toast({
              title: 'Verify your email',
              description: 'Check your email for the verification code to continue.',
            })
            router.push(`/verify-email?email=${encodeURIComponent(values.email)}`)
            return
          }

          const token = data.token ?? data.accessToken
          if (token) {
            setAuthToken(token)
          }
          setEmailVerified(true)

          toast({
            title: 'Welcome back',
            description: 'You are now signed in to Veltrix.',
          })
          router.push('/dashboard')
        },
        onError: (error) => {
          toast({
            title: 'Sign in failed',
            description: error.message,
            variant: 'destructive',
          })
        },
      },
    )
  })

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-cyan-500/30 blur-[140px]" />
        <div className="absolute bottom-0 left-10 h-72 w-72 rounded-full bg-yellow-400/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.2),_rgba(2,6,23,0.9))]" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <FadeInSection>
          <section className="space-y-10">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-400 text-lg font-bold text-slate-950">
              AC
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-yellow-200/80">AllCard</p>
              <h1 className="text-3xl font-semibold">Welcome back</h1>
            </div>
          </div>

          <div className="space-y-5">
            <p className="text-xl text-slate-200">
              Manage cards, wallets, and payments with a calm, precise workflow built for modern teams.
            </p>
            <div className="grid gap-4">
              {featureHighlights.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
                >
                  <h3 className="text-base font-semibold text-white">{feature.title}</h3>
                  <p className="text-sm text-slate-300">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-slate-300">
            {trustSignals.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-wide text-slate-200">
                  {item.label}
                </span>
                <span>{item.value}</span>
              </div>
            ))}
          </div>
          </section>
        </FadeInSection>

        <FadeInSection delay={120}>
          <section className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.45)] backdrop-blur">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold">Sign in to AllCard</h2>
            <p className="text-sm text-slate-300">
              Use your work email to access your dashboards and cards.
            </p>
          </div>

          <form className="mt-8 space-y-5" onSubmit={onSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200" htmlFor="email">
                Email address
              </label>
              <Input
                id="email"
                type="email"
                placeholder="you@allcard.com"
                className="border-white/10 bg-white/10 text-white placeholder:text-slate-400"
                aria-invalid={Boolean(errors.email)}
                autoComplete="email"
                {...register('email', {
                  required: 'Email is required',
                })}
              />
              {errors.email?.message && (
                <p className="text-xs text-red-300">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-200" htmlFor="password">
                  Password
                </label>
                <Link className="text-xs text-yellow-300 hover:text-yellow-200" href="/signup">
                  Create account
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                className="border-white/10 bg-white/10 text-white placeholder:text-slate-400"
                aria-invalid={Boolean(errors.password)}
                autoComplete="current-password"
                {...register('password', {
                  required: 'Password is required',
                })}
              />
              {errors.password?.message && (
                <p className="text-xs text-red-300">{errors.password.message}</p>
              )}
            </div>

            <div className="flex items-center justify-between text-sm text-slate-300">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-white/30 bg-white/10 text-yellow-400"
                />
                Remember this device
              </label>
              <Link className="text-xs text-slate-300 hover:text-white" href="/signin">
                Forgot password?
              </Link>
            </div>

            {signin.error?.message && (
              <p className="rounded-2xl border border-red-400/20 bg-red-500/10 px-3 py-2 text-xs text-red-200">
                {signin.error.message}
              </p>
            )}

            <Button
              type="submit"
              disabled={signin.isPending}
              className="h-11 w-full bg-yellow-400 text-slate-950 hover:bg-yellow-300"
            >
              {signin.isPending ? 'Signing in...' : 'Continue to dashboard'}
            </Button>
          </form>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-slate-300">
            New to AllCard?{' '}
            <Link className="text-yellow-300 hover:text-yellow-200" href="/signup">
              Create your account
            </Link>
            <span className="block pt-2 text-[11px] text-slate-400">
              By signing in you agree to our Terms of Use and Privacy Policy.
            </span>
          </div>
          </section>
        </FadeInSection>
      </div>
    </div>
  )
}
