import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import FadeInSection from '@/components/fade-in-section'

export type ProviderOption = {
  name: string
  description: string
  slug: string
  badge?: string
}

type ProviderSelectProps = {
  title: string
  description: string
  providers: ProviderOption[]
  basePath: string
}

export default function ProviderSelect({
  title,
  description,
  providers,
  basePath,
}: ProviderSelectProps) {
  return (
    <div className="space-y-8 px-6 py-8 lg:px-10">
      <FadeInSection>
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div>
            <h2 className="text-2xl font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-slate-500">{description}</p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {providers.map((provider) => (
              <Link
                key={provider.slug}
                href={`${basePath}/${provider.slug}`}
                className="group rounded-2xl border border-slate-100 bg-slate-50 p-4 transition hover:border-slate-200 hover:bg-white"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold text-slate-900">{provider.name}</h3>
                      {provider.badge ? (
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-emerald-700">
                          {provider.badge}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm text-slate-500">{provider.description}</p>
                  </div>
                  <ChevronRight className="mt-1 h-4 w-4 text-slate-400 transition group-hover:translate-x-1 group-hover:text-slate-600" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </FadeInSection>
    </div>
  )
}
