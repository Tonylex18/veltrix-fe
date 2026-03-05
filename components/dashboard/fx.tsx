import { Globe, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import FadeInSection from '@/components/fade-in-section'

const previewRates = [
  { pair: 'USD → GBP', rate: '0.79', status: 'Stable' },
  { pair: 'USD → EUR', rate: '0.92', status: 'Stable' },
  { pair: 'USD → NGN', rate: '1,480.50', status: 'Volatile' },
]

export default function FxPage() {
  return (
    <div className="space-y-8 px-6 py-8 lg:px-10">
      <FadeInSection>
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-semibold">Global FX</h2>
                <Badge className="bg-slate-100 text-slate-600">Coming soon</Badge>
              </div>
              <p className="text-sm text-slate-500">
                We are building multi-currency wallets with live conversion.
              </p>
            </div>
            <Button variant="outline" className="border-slate-200">
              <Sparkles className="h-4 w-4" />
              Join waitlist
            </Button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {previewRates.map((rate) => (
              <div key={rate.pair} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-900">{rate.pair}</p>
                  <Badge
                    className={
                      rate.status === 'Stable'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-amber-100 text-amber-700'
                    }
                  >
                    {rate.status}
                  </Badge>
                </div>
                <p className="mt-3 text-2xl font-semibold text-slate-900">{rate.rate}</p>
                <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                  <Globe className="h-3 w-3" />
                  Live pricing preview
                </div>
              </div>
            ))}
          </div>
        </section>
      </FadeInSection>
    </div>
  )
}
