import { ArrowUpRight, Plus, Wallet } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import FadeInSection from '@/components/fade-in-section'

const wallets = [
  {
    name: 'Operating Wallet',
    currency: 'USD',
    balance: '$28,450.32',
    status: 'Primary',
  },
  {
    name: 'Growth Wallet',
    currency: 'GBP',
    balance: '£8,120.75',
    status: 'Active',
  },
  {
    name: 'Travel Wallet',
    currency: 'EUR',
    balance: '€3,980.10',
    status: 'Active',
  },
]

const transfers = [
  {
    title: 'Ops to Growth Wallet',
    amount: '-$4,200.00',
    status: 'Completed',
    date: 'Today · 11:10 AM',
  },
  {
    title: 'Bank deposit',
    amount: '+$12,500.00',
    status: 'Completed',
    date: 'Feb 25 · 8:45 AM',
  },
  {
    title: 'Travel card top-up',
    amount: '-€1,200.00',
    status: 'Pending',
    date: 'Feb 24 · 4:12 PM',
  },
]

export default function WalletsPage() {
  return (
    <div className="space-y-8 px-6 py-8 lg:px-10">
      <FadeInSection>
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-500">Total balance</p>
              <h2 className="text-3xl font-semibold">$40,551.17</h2>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="border-slate-200">
                <ArrowUpRight className="h-4 w-4" />
                Transfer funds
              </Button>
              <Button className="bg-slate-900 text-white hover:bg-slate-800">
                <Plus className="h-4 w-4" />
                Add wallet
              </Button>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {wallets.map((wallet) => (
              <div key={wallet.name} className="rounded-2xl border border-slate-100 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Wallet className="h-4 w-4" />
                    <span className="text-sm font-semibold text-slate-900">{wallet.name}</span>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-700">{wallet.status}</Badge>
                </div>
                <p className="mt-4 text-2xl font-semibold text-slate-900">{wallet.balance}</p>
                <p className="text-xs text-slate-500">Currency: {wallet.currency}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeInSection>

      <FadeInSection delay={120}>
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Recent wallet transfers</h3>
            <Button variant="outline" className="border-slate-200">
              Export
            </Button>
          </div>
          <div className="mt-6 space-y-4">
            {transfers.map((transfer) => (
              <div
                key={`${transfer.title}-${transfer.amount}`}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{transfer.title}</p>
                  <p className="text-xs text-slate-500">{transfer.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{transfer.amount}</p>
                  <Badge
                    className={
                      transfer.status === 'Pending'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-emerald-100 text-emerald-700'
                    }
                  >
                    {transfer.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </section>
      </FadeInSection>
    </div>
  )
}
