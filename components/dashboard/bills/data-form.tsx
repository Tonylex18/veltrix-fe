import PaymentForm from '@/components/dashboard/payment-form'

const providerLabels: Record<string, string> = {
  airtel: 'Airtel',
  mtn: 'MTN',
  glo: 'Glo',
  '9mobile': '9mobile',
}

function formatProvider(slug: string) {
  return providerLabels[slug] ?? slug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())
}

export default function DataForm({ provider }: { provider: string }) {
  const providerName = formatProvider(provider)

  return (
    <PaymentForm
      title={`Purchase ${providerName} Data`}
      subtitle="Pick a data plan and deliver instantly."
      badge="Bundles"
      ctaLabel="Purchase data"
      fields={[
        {
          id: 'phone',
          label: 'Phone number',
          type: 'tel',
          placeholder: 'e.g. 08011111111',
        },
        {
          id: 'plan',
          label: 'Data plan',
          kind: 'select',
          options: [
            { label: '1GB · 30 days', value: '1gb' },
            { label: '2.5GB · 30 days', value: '2-5gb' },
            { label: '5GB · 30 days', value: '5gb' },
            { label: '10GB · 30 days', value: '10gb' },
          ],
        },
        {
          id: 'amount',
          label: 'Amount',
          type: 'number',
          placeholder: '₦2,500',
        },
      ]}
    />
  )
}
