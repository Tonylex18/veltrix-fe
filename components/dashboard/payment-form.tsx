import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import FadeInSection from '@/components/fade-in-section'

export type FormField =
  | {
      id: string
      label: string
      placeholder?: string
      type?: 'text' | 'number' | 'tel' | 'email'
      helper?: string
      kind?: 'input'
    }
  | {
      id: string
      label: string
      options: { label: string; value: string }[]
      helper?: string
      kind: 'select'
    }

export type PaymentFormProps = {
  title: string
  subtitle: string
  badge?: string
  fields: FormField[]
  ctaLabel: string
}

export default function PaymentForm({
  title,
  subtitle,
  badge,
  fields,
  ctaLabel,
}: PaymentFormProps) {
  return (
    <div className="space-y-8 px-6 py-8 lg:px-10">
      <FadeInSection>
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-semibold">{title}</h2>
                {badge ? <Badge className="bg-slate-100 text-slate-600">{badge}</Badge> : null}
              </div>
              <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
            </div>
          </div>

          <form className="mt-6 space-y-4">
            {fields.map((field) => (
              <div key={field.id} className="space-y-2">
                <label className="text-sm font-medium text-slate-700" htmlFor={field.id}>
                  {field.label}
                </label>
                {'kind' in field && field.kind === 'select' ? (
                  <select
                    id={field.id}
                    className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-xs focus-visible:border-slate-400 focus-visible:outline-none"
                  >
                    {field.options.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <Input
                    id={field.id}
                    type={field.type ?? 'text'}
                    placeholder={field.placeholder}
                    className="border-slate-200 bg-white"
                  />
                )}
                {field.helper ? (
                  <p className="text-xs text-slate-500">{field.helper}</p>
                ) : null}
              </div>
            ))}

            <Button className="h-11 w-full bg-slate-900 text-white hover:bg-slate-800">
              {ctaLabel}
            </Button>
          </form>
        </section>
      </FadeInSection>
    </div>
  )
}
