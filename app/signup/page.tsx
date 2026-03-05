'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import FadeInSection from '@/components/fade-in-section'
import { useSignup } from '@/hooks/auth/use-signup'
import { toast } from '@/hooks/use-toast'

const benefits = [
  {
    title: 'Instant card issuing',
    description: 'Launch cards in minutes with clear limits and smart approvals.',
  },
  {
    title: 'Team-ready controls',
    description: 'Delegate budgets, track spend, and review activity in real time.',
  },
  {
    title: 'Global payouts',
    description: 'Move funds across wallets with transparent exchange rates.',
  },
]

type SignupFormValues = {
  fullName: string
  email: string
  phoneNumber: string
  password: string
  confirmPassword: string
  acceptTerms: boolean
}

export default function SignUpPage() {
  const router = useRouter()
  const signup = useSignup()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    defaultValues: {
      fullName: '',
      email: '',
      phoneNumber: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  })

  const onSubmit = handleSubmit((values) => {
    signup.mutate(
      {
        fullName: values.fullName,
        email: values.email,
        phoneNumber: values.phoneNumber,
        password: values.password,
      },
      {
        onSuccess: () => {
          toast({
            title: 'Account created',
            description: 'Check your email for the verification code.',
          })
          router.push(`/verify-email?email=${encodeURIComponent(values.email)}`)
        },
        onError: (error) => {
          toast({
            title: 'Sign up failed',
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
        <div className="absolute -top-32 left-0 h-80 w-80 rounded-full bg-emerald-400/25 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-500/25 blur-[160px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(30,41,59,0.2),_rgba(2,6,23,0.92))]" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-[0.95fr_1.05fr]">
        <FadeInSection>
          <section className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.45)] backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/80">Veltrix</p>
              <h1 className="mt-2 text-2xl font-semibold">Create your account</h1>
              <p className="mt-2 text-sm text-slate-300">
                Set up your workspace and get your first card issued today.
              </p>
            </div>
            <div className="hidden h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-sm font-semibold text-white sm:flex">
              AC
            </div>
          </div>

          <form className="mt-8 space-y-5" onSubmit={onSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200" htmlFor="full-name">
                Full name
              </label>
              <Input
                id="full-name"
                placeholder="Jordan Lee"
                className="border-white/10 bg-white/10 text-white placeholder:text-slate-400"
                aria-invalid={Boolean(errors.fullName)}
                autoComplete="name"
                {...register('fullName', {
                  required: 'Full name is required',
                })}
              />
              {errors.fullName?.message && (
                <p className="text-xs text-red-300">{errors.fullName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200" htmlFor="email">
                Work email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="jordan@allcard.com"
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
              <label className="text-sm font-medium text-slate-200" htmlFor="phone-number">
                Phone number
              </label>
              <Input
                id="phone-number"
                placeholder="+234 801 234 5678"
                className="border-white/10 bg-white/10 text-white placeholder:text-slate-400"
                aria-invalid={Boolean(errors.phoneNumber)}
                autoComplete="tel"
                {...register('phoneNumber', {
                  required: 'Phone number is required',
                })}
              />
              {errors.phoneNumber?.message && (
                <p className="text-xs text-red-300">{errors.phoneNumber.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200" htmlFor="password">
                Password
              </label>
              <Input
                id="password"
                type="password"
                placeholder="Create a strong password"
                className="border-white/10 bg-white/10 text-white placeholder:text-slate-400"
                aria-invalid={Boolean(errors.password)}
                autoComplete="new-password"
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 8,
                    message: 'Password must be at least 8 characters',
                  },
                })}
              />
              {errors.password?.message && (
                <p className="text-xs text-red-300">{errors.password.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label
                className="text-sm font-medium text-slate-200"
                htmlFor="confirm-password"
              >
                Confirm password
              </label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="Re-enter your password"
                className="border-white/10 bg-white/10 text-white placeholder:text-slate-400"
                aria-invalid={Boolean(errors.confirmPassword)}
                autoComplete="new-password"
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: (value, values) =>
                    value === values.password || 'Passwords do not match',
                })}
              />
              {errors.confirmPassword?.message && (
                <p className="text-xs text-red-300">{errors.confirmPassword.message}</p>
              )}
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-300">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-white/30 bg-white/10 text-emerald-400"
                {...register('acceptTerms', {
                  required: 'You must accept the terms to continue',
                })}
              />
              I agree to the Veltirx terms and product updates.
            </label>
            {errors.acceptTerms?.message && (
              <p className="text-xs text-red-300">{errors.acceptTerms.message}</p>
            )}

            {signup.error?.message && (
              <p className="rounded-2xl border border-red-400/20 bg-red-500/10 px-3 py-2 text-xs text-red-200">
                {signup.error.message}
              </p>
            )}

            <Button
              type="submit"
              disabled={signup.isPending}
              className="h-11 w-full bg-yellow-400 text-slate-950 hover:bg-yellow-300"
            >
              {signup.isPending ? 'Creating account...' : 'Create Veltrix account'}
            </Button>

            <p className="text-xs text-slate-400">
              Already have an account?{' '}
              <Link className="text-emerald-200 hover:text-emerald-100" href="/signin">
                Sign in here
              </Link>
            </p>
          </form>
          </section>
        </FadeInSection>

        <FadeInSection delay={120}>
          <section className="space-y-8">
          <div>
            <h2 className="text-3xl font-semibold">Launch a flexible payments hub.</h2>
            <p className="mt-3 text-lg text-slate-300">
              Veltrix keeps your cards, wallets, and approvals moving without the noise.
            </p>
          </div>

          <div className="grid gap-4">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
              >
                <h3 className="text-base font-semibold text-white">{benefit.title}</h3>
                <p className="text-sm text-slate-300">{benefit.description}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-slate-200">Starter workspace preview</p>
            <div className="mt-4 grid gap-3 text-sm text-slate-300">
              <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                <span>Operations wallet</span>
                <span className="text-emerald-200">$12,800.00</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                <span>Marketing wallet</span>
                <span className="text-emerald-200">$3,640.50</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                <span>Travel card</span>
                <span className="text-emerald-200">Active · $1,200 limit</span>
              </div>
            </div>
          </div>
          </section>
        </FadeInSection>
      </div>
    </div>
  )
}
