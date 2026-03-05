import PaymentForm from '@/components/dashboard/payment-form'

const providerLabels: Record<string, string> = {
  africa: 'Africa Top-up',
  europe: 'Europe Top-up',
  americas: 'Americas Top-up',
}

function formatProvider(slug: string) {
  return providerLabels[slug] ?? slug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())
}

export default function ForeignAirtimeForm({ provider }: { provider: string }) {
  const providerName = formatProvider(provider)

  return (
    <PaymentForm
      title={`Send ${providerName}`}
      subtitle="International airtime with transparent FX rates."
      badge="Global"
      ctaLabel="Send airtime"
      fields={[
        {
          id: 'country',
          label: 'Destination country',
          kind: 'select',
          options: [
            { label: 'Ghana', value: 'gh' },
            { label: 'Kenya', value: 'ke' },
            { label: 'United States', value: 'us' },
            { label: 'United Kingdom', value: 'uk' },
          ],
        },
        {
          id: 'phone',
          label: 'Phone number',
          type: 'tel',
          placeholder: '+1 555 0100',
        },
        {
          id: 'amount',
          label: 'Amount',
          type: 'number',
          placeholder: '$20',
        },
      ]}
    />
  )
}
