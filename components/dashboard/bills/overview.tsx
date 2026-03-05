import Link from 'next/link'
import { Cable, Factory, PhoneCall, Smartphone, Wifi } from 'lucide-react'
import FadeInSection from '@/components/fade-in-section'

const services = [
  {
    title: 'Airtime',
    description: 'Recharge mobile lines instantly.',
    href: '/dashboard/bills/airtime',
    icon: PhoneCall,
  },
  {
    title: 'Data',
    description: 'Buy data bundles for any network.',
    href: '/dashboard/bills/data',
    icon: Wifi,
  },
  {
    title: 'Electricity',
    description: 'Pay prepaid or postpaid meters.',
    href: '/dashboard/bills/electricity',
    icon: Factory,
  },
  {
    title: 'TV Subscription',
    description: 'Renew cable and streaming packages.',
    href: '/dashboard/bills/tv',
    icon: Cable,
  },
  {
    title: 'Foreign Airtime',
    description: 'Send airtime to global numbers.',
    href: '/dashboard/bills/foreign-airtime',
    icon: Smartphone,
  },
]

export default function BillsOverview() {
  return (
    <div className="space-y-8 px-6 py-8 lg:px-10">
      <FadeInSection>
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div>
            <h2 className="text-2xl font-semibold">Bills & Utilities</h2>
            <p className="mt-2 text-sm text-slate-500">
              Choose a service to continue with payment and provider selection.
            </p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-4 transition hover:border-slate-200 hover:bg-white"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white">
                  <service.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{service.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{service.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </FadeInSection>
    </div>
  )
}
