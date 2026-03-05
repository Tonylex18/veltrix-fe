import { CreditCard, Lock, Plus } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import FadeInSection from '@/components/fade-in-section'

const cards = [
  {
    name: 'AllCard Ops',
    lastFour: '4821',
    limit: '$12,000',
    spend: '$8,320',
    status: 'Active',
  },
  {
    name: 'Growth Team',
    lastFour: '1092',
    limit: '$4,500',
    spend: '$1,920',
    status: 'Active',
  },
  {
    name: 'Travel Pool',
    lastFour: '7764',
    limit: '$2,800',
    spend: '$640',
    status: 'Paused',
  },
]

const policies = [
  {
    title: 'Expense policy',
    description: 'Spending only on SaaS and travel vendors.',
  },
  {
    title: 'Approval flow',
    description: 'Transactions above $2,500 require approval.',
  },
  {
    title: 'Card freeze',
    description: 'Auto-freeze after 3 failed payment attempts.',
  },
]

export default function CardsPage() {
  return (
    <div className="space-y-8 px-6 py-8 lg:px-10">
      <FadeInSection>
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold">Cards overview</h2>
              <p className="text-sm text-slate-500">Track limits, status, and controls.</p>
            </div>
            <Button className="bg-slate-900 text-white hover:bg-slate-800">
              <Plus className="h-4 w-4" />
              Create card
            </Button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {cards.map((card) => (
              <div key={card.name} className="rounded-2xl border border-slate-100 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-600">
                    <CreditCard className="h-4 w-4" />
                    <span className="text-sm font-semibold text-slate-900">{card.name}</span>
                  </div>
                  <Badge
                    className={
                      card.status === 'Active'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-200 text-slate-700'
                    }
                  >
                    {card.status}
                  </Badge>
                </div>
                <p className="mt-4 text-2xl font-semibold text-slate-900">{card.limit}</p>
                <p className="text-xs text-slate-500">•••• {card.lastFour}</p>
                <div className="mt-4 text-sm text-slate-500">
                  <span className="text-slate-900">{card.spend}</span> spent this month
                </div>
              </div>
            ))}
          </div>
        </section>
      </FadeInSection>

      <FadeInSection delay={120}>
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Controls & policies</h3>
            <Button variant="outline" className="border-slate-200">
              <Lock className="h-4 w-4" />
              Manage
            </Button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {policies.map((policy) => (
              <div key={policy.title} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">{policy.title}</p>
                <p className="mt-2 text-sm text-slate-500">{policy.description}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeInSection>
    </div>
  )
}
