import { BarChart3, TrendingDown, TrendingUp } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import FadeInSection from '@/components/fade-in-section'

const insights = [
  {
    label: 'Total spend',
    value: '$68,420.24',
    trend: '+8.4%',
    trendUp: true,
  },
  {
    label: 'Average transaction',
    value: '$428.90',
    trend: '-2.1%',
    trendUp: false,
  },
  {
    label: 'Active cards',
    value: '14',
    trend: '+3',
    trendUp: true,
  },
]

const categories = [
  { name: 'SaaS & tools', share: '36%' },
  { name: 'Travel & ops', share: '24%' },
  { name: 'Marketing', share: '18%' },
  { name: 'Payroll', share: '12%' },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-8 px-6 py-8 lg:px-10">
      <FadeInSection>
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Spend analytics</h2>
              <p className="text-sm text-slate-500">Performance across wallets and cards.</p>
            </div>
            <Badge className="bg-indigo-100 text-indigo-700">Last 30 days</Badge>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {insights.map((insight) => (
              <div key={insight.label} className="rounded-2xl border border-slate-100 p-4">
                <p className="text-xs uppercase text-slate-500">{insight.label}</p>
                <p className="mt-3 text-2xl font-semibold text-slate-900">{insight.value}</p>
                <div className="mt-2 flex items-center gap-2 text-sm">
                  {insight.trendUp ? (
                    <TrendingUp className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-rose-500" />
                  )}
                  <span className={insight.trendUp ? 'text-emerald-600' : 'text-rose-500'}>
                    {insight.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </FadeInSection>

      <FadeInSection delay={120}>
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Top categories</h3>
            <BarChart3 className="h-5 w-5 text-slate-400" />
          </div>
          <div className="mt-6 space-y-4">
            {categories.map((category) => (
              <div key={category.name} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span className="text-sm font-medium text-slate-900">{category.name}</span>
                <Badge className="bg-slate-200 text-slate-700">{category.share}</Badge>
              </div>
            ))}
          </div>
        </section>
      </FadeInSection>
    </div>
  )
}
