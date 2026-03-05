'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import FadeInSection from '@/components/fade-in-section'
import { useVerifyEmail } from '@/hooks/auth/use-verify-email'
import { toast } from '@/hooks/use-toast'

type VerifyEmailFormValues = {
  otp: string
}

export default function VerifyEmailPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get('email')
  const verifyEmail = useVerifyEmail()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VerifyEmailFormValues>({
    defaultValues: {
      otp: '',
    },
  })

  const onSubmit = handleSubmit((values) => {
    if (!email) {
      toast({
        title: 'Email missing',
        description: 'Please return to sign up and request a new verification code.',
        variant: 'destructive',
      })
      return
    }

    verifyEmail.mutate(
      { email, otp: values.otp },
      {
        onSuccess: () => {
          toast({
            title: 'Email verified',
            description: 'Your account is verified. Redirecting you now.',
          })
          router.push('/signin')
        },
        onError: (error) => {
          toast({
            title: 'Verification failed',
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
        <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-amber-400/20 blur-[120px]" />
        <div className="absolute bottom-0 left-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.2),_rgba(2,6,23,0.92))]" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-screen max-w-4xl items-center px-6 py-16">
        <FadeInSection>
          <section className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.45)] backdrop-blur">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">
                Veltrix
              </p>
              <h1 className="text-2xl font-semibold">Verify your email</h1>
              <p className="text-sm text-slate-300">
                Enter the one-time code sent to your email to activate your account.
              </p>
              {email && (
                <p className="text-xs text-slate-400">
                  Code sent to <span className="text-slate-200">{email}</span>
                </p>
              )}
            </div>

            <form className="mt-8 space-y-5" onSubmit={onSubmit}>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200" htmlFor="otp">
                  Verification code
                </label>
                <Input
                  id="otp"
                  placeholder="Enter the 6-digit code"
                  className="border-white/10 bg-white/10 text-white placeholder:text-slate-400"
                  inputMode="numeric"
                  aria-invalid={Boolean(errors.otp)}
                  {...register('otp', {
                    required: 'Verification code is required',
                    minLength: {
                      value: 4,
                      message: 'Verification code is too short',
                    },
                  })}
                />
                {errors.otp?.message && (
                  <p className="text-xs text-red-300">{errors.otp.message}</p>
                )}
              </div>

              {verifyEmail.error?.message && (
                <p className="rounded-2xl border border-red-400/20 bg-red-500/10 px-3 py-2 text-xs text-red-200">
                  {verifyEmail.error.message}
                </p>
              )}

              <Button
                type="submit"
                disabled={verifyEmail.isPending}
                className="h-11 w-full bg-amber-400 text-slate-950 hover:bg-amber-300"
              >
                {verifyEmail.isPending ? 'Verifying...' : 'Verify email'}
              </Button>
            </form>

            <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
              <span>Didn’t get a code?</span>
              <Link className="text-amber-200 hover:text-amber-100" href="/signup">
                Go back to sign up
              </Link>
            </div>
          </section>
        </FadeInSection>
      </div>
    </div>
  )
}
