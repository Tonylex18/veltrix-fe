import PaymentForm from '@/components/dashboard/payment-form'

const providerLabels: Record<string, string> = {
  alcatraz: 'Alcatraz',
  blackout: 'Blackout',
  pulse: 'Pulse',
  nimbus: 'Nimbus',
}

function formatProvider(slug: string) {
  return providerLabels[slug] ?? slug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())
}

export default function SmsProviderForm({ provider }: { provider: string }) {
  const providerName = formatProvider(provider)

  return (
    <PaymentForm
      title={`${providerName} SMS Verification`}
      subtitle="Request verification numbers and manage incoming codes."
      badge="Live routing"
      ctaLabel="Start verification"
      fields={[
        {
          id: 'service',
          label: 'Service / App',
          placeholder: 'e.g. Telegram, WhatsApp, Gmail',
        },
        {
          id: 'country',
          label: 'Country',
          kind: 'select',
          options: [
            { label: 'United States', value: 'us' },
            { label: 'United Kingdom', value: 'uk' },
            { label: 'Nigeria', value: 'ng' },
            { label: 'Canada', value: 'ca' },
          ],
        },
        {
          id: 'quantity',
          label: 'Quantity',
          type: 'number',
          placeholder: '1',
          helper: 'Multiple numbers will be ordered in parallel.',
        },
        {
          id: 'budget',
          label: 'Max price per number',
          type: 'number',
          placeholder: '$0.50',
        },
      ]}
    />
  )
}
