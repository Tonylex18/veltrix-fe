'use client'

import Link from 'next/link'
import {
  Bell,
  CreditCard,
  Globe2,
  Gift,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  Smartphone,
  SmartphoneNfc,
  Ticket,
  Tv,
  Wallet,
  Zap,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import FadeInSection from '@/components/fade-in-section'
import { useCurrentUser } from '@/hooks/auth/use-current-user'

const quickServices = [
  {
    title: 'Support Tickets',
    description: 'Get help and resolve issues fast.',
    icon: Ticket,
    accent: 'bg-violet-100 text-violet-600',
  },
  {
    title: 'SMS Verification',
    description: 'Virtual phone numbers on demand.',
    icon: MessageSquare,
    accent: 'bg-orange-100 text-orange-600',
  },
  {
    title: 'Data Bundle',
    description: 'Buy data packages with ease.',
    icon: Smartphone,
    accent: 'bg-sky-100 text-sky-600',
  },
  {
    title: 'International Airtime',
    description: 'Top-up phones globally.',
    icon: Globe2,
    accent: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Airtime TopUp',
    description: 'Recharge your phone instantly.',
    icon: PhoneCall,
    accent: 'bg-emerald-100 text-emerald-600',
  },
  {
    title: 'Electricity',
    description: 'Pay electricity bills.',
    icon: Zap,
    accent: 'bg-amber-100 text-amber-600',
  },
  {
    title: 'TV',
    description: 'Cable & streaming services.',
    icon: Tv,
    accent: 'bg-fuchsia-100 text-fuchsia-600',
  },
  {
    title: 'Proxies',
    description: 'Coming soon.',
    icon: ShieldCheck,
    accent: 'bg-slate-100 text-slate-600',
  },
  {
    title: 'ESIM',
    description: 'Coming soon.',
    icon: SmartphoneNfc,
    accent: 'bg-teal-100 text-teal-600',
  },
  {
    title: 'Refer and Earn',
    description: 'Invite friends & earn.',
    icon: Gift,
    accent: 'bg-rose-100 text-rose-600',
  },
]

const stats = [
  {
    label: 'Transactions (This Month)',
    value: '0',
    description: 'No transactions yet',
    icon: CreditCard,
  },
  {
    label: 'Funded (This Month)',
    value: '₦0',
    description: 'No funding yet',
    icon: Wallet,
  },
  {
    label: 'Total Spent (Services)',
    value: '₦0',
    description: 'All time purchases',
    icon: CreditCard,
  },
]

const getInitials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

export default function DashboardOverview() {
  const { data: user } = useCurrentUser()
  const rawName = user?.fullName ?? [user?.firstName, user?.lastName].filter(Boolean).join(' ')
  const displayName = rawName.trim() ? rawName : 'Welcome'
  const initials = getInitials(displayName) || 'VA'
  const isVerified = Boolean(user?.isEmailVerified)

  return (
    <div className="space-y-8 px-6 py-8 lg:px-10">
      <FadeInSection>
        <section className="rounded-3xl bg-gradient-to-r from-yellow-400 via-yellow-400 to-yellow-500 p-6 text-white shadow-[0_20px_60px_rgba(37,99,235,0.35)]">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-lg font-semibold">
                {initials}
              </div>
              <div>
                <p className="text-lg font-semibold">{displayName}</p>
                <p className="text-xs text-white/80">Welcome back!</p>
                <Badge className="mt-2 bg-white/20 text-white">
                  {isVerified ? 'Verified User' : 'Unverified User'}
                </Badge>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-white/80">
              <Wallet className="h-4 w-4" />
              Balance
            </div>
            <p className="text-2xl font-semibold">₦0</p>
          </div>

          <div className="mt-4 rounded-2xl bg-white/15 p-4">
            <Button className="w-full bg-white text-blue-600 hover:bg-white/90">
              + Deposit Funds
            </Button>
          </div>
        </section>
      </FadeInSection>

      {/* <FadeInSection delay={120}>
        <section>
          <h2 className="text-sm font-semibold text-slate-500">Quick Services</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {quickServices.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${service.accent}`}>
                  <service.icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-sm font-semibold text-slate-900">
                  {service.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">{service.description}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeInSection> */}

      <FadeInSection delay={260}>
        <section className="grid gap-4 md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {stat.label}
                </p>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                  <stat.icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-lg font-semibold text-slate-900">{stat.value}</p>
              <p className="text-xs text-slate-500">{stat.description}</p>
            </div>
          ))}
        </section>
      </FadeInSection>

      <FadeInSection delay={320}>
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Recent Transactions</h3>
              <p className="text-sm text-slate-500">Latest activity across services.</p>
            </div>
            <Link className="text-sm text-blue-600 hover:text-blue-500" href="/dashboard">
              View All
            </Link>
          </div>
          <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
            No transactions yet.
          </div>
        </section>
      </FadeInSection>
    </div>
  )
}
