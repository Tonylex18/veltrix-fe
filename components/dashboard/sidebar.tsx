'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Cable,
  ChevronDown,
  Clock,
  ClipboardList,
  Home,
  LifeBuoy,
  ListOrdered,
  MessageSquare,
  PhoneCall,
  Plus,
  CardSim,
  Receipt,
  Server,
  Smartphone,
  Users,
  Wifi,
  Zap,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const mainItems = [{ label: 'Dashboard', icon: Home, href: '/dashboard', match: '/dashboard' }]

const fundWalletItems = [
  { label: 'Deposit', icon: Plus, href: '/dashboard/wallets', match: '/dashboard/wallets' },
  { label: 'Fund History', icon: ClipboardList, href: '/dashboard/payments', match: '/dashboard/payments' },
]

const smsItems = [
  {
    label: 'SMS Verification',
    icon: MessageSquare,
    href: '/dashboard/sms-verification',
    match: '/dashboard/sms-verification',
  },
  { label: 'Order History', icon: ListOrdered, href: '/dashboard/cards', match: '/dashboard/cards' },
]

const utilitiesItems = [
  { label: 'Airtime', icon: PhoneCall, href: '/dashboard/bills/airtime', match: '/dashboard/bills/airtime' },
  { label: 'Data', icon: Wifi, href: '/dashboard/bills/data', match: '/dashboard/bills/data' },
  {
    label: 'Electricity bill',
    icon: Zap,
    href: '/dashboard/bills/electricity',
    match: '/dashboard/bills/electricity',
  },
  { label: 'Tv subscription', icon: Cable, href: '/dashboard/bills/tv', match: '/dashboard/bills/tv' },
  {
    label: 'Foreign airtime',
    icon: Smartphone,
    href: '/dashboard/bills/foreign-airtime',
    match: '/dashboard/bills/foreign-airtime',
  },
  {
    label: 'Recent Utility Transactions',
    icon: Clock,
    href: '/dashboard/bills',
    match: '/dashboard/bills',
  },
]

const miscItems = [
  { label: 'ESIM', icon: CardSim, soon: true },
  { label: 'Refer & Earn', icon: Users },
  { label: 'Proxies', icon: Server, soon: true },
]

const lowerItems = [
  { label: 'Transactions', icon: Receipt, href: '/dashboard/payments', match: '/dashboard/payments' },
  { label: 'Support Tickets', icon: LifeBuoy, disabled: true },
]

const isMatch = (pathname: string, match?: string) => {
  if (!match) return false
  return match === '/dashboard' ? pathname === match : pathname.startsWith(match)
}

export default function DashboardSidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [isFundOpen, setIsFundOpen] = useState(false)
  const [isSmsOpen, setIsSmsOpen] = useState(false)
  const [isUtilitiesOpen, setIsUtilitiesOpen] = useState(false)

  useEffect(() => {
    const handleOpen = () => setIsOpen(true)
    window.addEventListener('dashboard:sidebar:open', handleOpen)
    return () => window.removeEventListener('dashboard:sidebar:open', handleOpen)
  }, [])

  const isFundActive = fundWalletItems.some((item) => isMatch(pathname, item.match))
  const isSmsActive = smsItems.some((item) => isMatch(pathname, item.match))
  const isUtilitiesActive = utilitiesItems.some((item) => isMatch(pathname, item.match))

  const isFundExpanded = isFundActive || isFundOpen
  const isSmsExpanded = isSmsActive || isSmsOpen
  const isUtilitiesExpanded = isUtilitiesActive || isUtilitiesOpen

  return (
    <>
      {isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          aria-label="Close sidebar"
        />
      ) : null}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 flex-col gap-6 border-r border-slate-200 bg-white px-6 py-8 shadow-xl transition-transform lg:static lg:z-auto lg:translate-x-0 lg:shadow-none',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 pb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400 text-sm font-semibold text-white">
            AN
          </div>
          <div>
            <p className="text-base font-semibold text-slate-900">Anthony Alex</p>
            <p className="text-sm text-slate-500">N0</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            {mainItems.map((item) => {
              const isActive = isMatch(pathname, item.match)
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition',
                    isActive ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50',
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              )
            })}
          </div>

          <div className="space-y-1">
            <button
              type="button"
              onClick={() => setIsFundOpen((prev) => !prev)}
              className={cn(
                'flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition',
                isFundExpanded
                  ? 'border border-blue-600 text-slate-900'
                  : 'text-slate-700 hover:bg-slate-50',
              )}
            >
              <span className="flex items-center gap-3">
                <Plus className="h-4 w-4" />
                Fund Wallet
              </span>
              <ChevronDown className={cn('h-4 w-4 transition', isFundExpanded && 'rotate-180')} />
            </button>

            {isFundExpanded ? (
              <div className="ml-4 space-y-1 border-l border-slate-200 pl-3">
                {fundWalletItems.map((item) => {
                  const isActive = isMatch(pathname, item.match)
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium transition',
                        isActive
                          ? 'bg-slate-100 text-slate-900'
                          : 'text-slate-500 hover:bg-slate-50',
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      <item.icon className="h-3.5 w-3.5" />
                      {item.label}
                    </Link>
                  )
                })}
              </div>
            ) : null}
          </div>

          <div className="space-y-1">
            <button
              type="button"
              onClick={() => setIsSmsOpen((prev) => !prev)}
              className={cn(
                'flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition',
                isSmsExpanded
                  ? 'border border-blue-600 text-slate-900'
                  : 'text-slate-700 hover:bg-slate-50',
              )}
            >
              <span className="flex items-center gap-3">
                <MessageSquare className="h-4 w-4" />
                SMS Verification
              </span>
              <ChevronDown className={cn('h-4 w-4 transition', isSmsExpanded && 'rotate-180')} />
            </button>

            {isSmsExpanded ? (
              <div className="ml-4 space-y-1 border-l border-slate-200 pl-3">
                {smsItems.map((item) => {
                  const isActive = isMatch(pathname, item.match)
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium transition',
                        isActive
                          ? 'bg-slate-100 text-slate-900'
                          : 'text-slate-500 hover:bg-slate-50',
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      <item.icon className="h-3.5 w-3.5" />
                      {item.label}
                    </Link>
                  )
                })}
              </div>
            ) : null}
          </div>

          <div className="space-y-1">
            <button
              type="button"
              onClick={() => setIsUtilitiesOpen((prev) => !prev)}
              className={cn(
                'flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition',
                isUtilitiesExpanded
                  ? 'border border-blue-600 text-slate-900'
                  : 'text-slate-700 hover:bg-slate-50',
              )}
            >
              <span className="flex items-center gap-3">
                <Zap className="h-4 w-4" />
                Pay Utilities Bills
              </span>
              <ChevronDown
                className={cn('h-4 w-4 transition', isUtilitiesExpanded && 'rotate-180')}
              />
            </button>

            {isUtilitiesExpanded ? (
              <div className="ml-4 space-y-1 border-l border-slate-200 pl-3">
                {utilitiesItems.map((item) => {
                  const isActive = isMatch(pathname, item.match)
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={cn(
                        'flex items-start gap-3 rounded-lg px-3 py-2 text-xs font-medium transition',
                        isActive
                          ? 'bg-slate-100 text-slate-900'
                          : 'text-slate-500 hover:bg-slate-50',
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      <item.icon className="mt-0.5 h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
              </div>
            ) : null}
          </div>

          <div className="space-y-1">
            {miscItems.map((item) => (
              <button
                key={item.label}
                type="button"
                className={cn(
                  'flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition',
                  'text-slate-700 hover:bg-slate-50',
                  item.soon && 'text-slate-400',
                )}
              >
                <span className="flex items-center gap-3">
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </span>
                {item.soon ? (
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-500">
                    Soon
                  </span>
                ) : null}
              </button>
            ))}
          </div>

          <div className="space-y-1 border-t border-slate-200 pt-4">
            {lowerItems.map((item) => {
              const isActive = isMatch(pathname, item.match)
              const isDisabled = item.disabled
              const content = (
                <span className="flex items-center gap-3">
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </span>
              )

              if (item.href && !isDisabled) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition',
                      isActive
                        ? 'bg-slate-100 text-slate-900'
                        : 'text-slate-700 hover:bg-slate-50',
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {content}
                  </Link>
                )
              }

              return (
                <button
                  key={item.label}
                  type="button"
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition',
                    'text-slate-400',
                  )}
                  aria-disabled={isDisabled}
                >
                  {content}
                </button>
              )
            })}
          </div>
        </div>
      </aside>
    </>
  )
}
