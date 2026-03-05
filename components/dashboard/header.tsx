'use client'

import { useMemo } from 'react'
import { usePathname } from 'next/navigation'
import { Badge, Bell, Menu, Plus, RefreshCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCurrentUser } from '@/hooks/auth/use-current-user'

const headerMap: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': {
    title: 'Wallet Overview',
    subtitle: 'Good afternoon, Ava',
  },
  '/dashboard/wallets': {
    title: 'Wallets',
    subtitle: 'Monitor balances and funding flows',
  },
  '/dashboard/cards': {
    title: 'Cards',
    subtitle: 'Manage virtual cards and spending limits',
  },
  '/dashboard/payments': {
    title: 'Payments',
    subtitle: 'Track payouts, bills, and approvals',
  },
  '/dashboard/fx': {
    title: 'Global FX',
    subtitle: 'Coming soon to AllCard',
  },
  '/dashboard/analytics': {
    title: 'Analytics',
    subtitle: 'Insights across wallets and cards',
  },
}

const getInitials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

export default function DashboardHeader() {
  const { data: user } = useCurrentUser()
  const rawName = user?.fullName ?? [user?.firstName, user?.lastName].filter(Boolean).join(' ')
  const displayName = rawName.trim() ? rawName : 'Welcome'
  const initials = getInitials(displayName) || 'VA'
  const isVerified = Boolean(user?.isEmailVerified)
  const pathname = usePathname()
  const header = useMemo(() => {
    if (pathname.startsWith('/dashboard/sms-verification')) {
      const segments = pathname.split('/').filter(Boolean)
      const provider = segments[2]
      if (!provider) {
        return { title: 'SMS Verification', subtitle: 'Select a provider to continue' }
      }

      const providerName = provider.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())
      return {
        title: `${providerName} SMS`,
        subtitle: 'Start a new verification session',
      }
    }

    if (pathname.startsWith('/dashboard/bills')) {
      const segments = pathname.split('/').filter(Boolean)
      const service = segments[2]
      const provider = segments[3]
      const serviceMap: Record<string, string> = {
        airtime: 'Airtime',
        data: 'Data',
        electricity: 'Electricity',
        tv: 'TV Subscription',
        'foreign-airtime': 'Foreign Airtime',
      }

      if (!service) {
        return {
          title: 'Bills & Utilities',
          subtitle: 'Choose a service to continue',
        }
      }

      const serviceName = serviceMap[service] ?? 'Bills Payment'
      if (!provider) {
        return {
          title: `${serviceName} Providers`,
          subtitle: 'Select a provider to continue',
        }
      }

      const providerName = provider.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())
      return {
        title: `${serviceName} · ${providerName}`,
        subtitle: 'Complete the payment details below',
      }
    }

    return headerMap[pathname] ?? headerMap['/dashboard']
  }, [pathname])

  return (
    <div className="sticky top-0 z-20 flex flex-col gap-4 border-b border-slate-200 bg-white px-6 py-3">
      <div className="flex w-full items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded-full border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            aria-label="Open menu"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('dashboard:sidebar:open'))
              }
            }}
          >
            <Menu className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="VerifyASAP logo" sizes="20" className="h-10 object-contain" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative rounded-full border border-slate-200 p-2 text-slate-600 hover:bg-slate-100">
            <Bell className="h-4 w-4" />
            <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-rose-500 text-[10px] text-white">
              5
            </span>
          </button>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-yellow-400 text-sm font-semibold text-white">
            {initials}
          </div>
        </div>
      </div>
    </div>
  )
}
