import PaymentForm from '@/components/dashboard/payment-form'

const providerLabels: Record<string, string> = {
  dstv: 'DSTV',
  gotv: 'GOTV',
  startimes: 'Startimes',
}

function formatProvider(slug: string) {
  return providerLabels[slug] ?? slug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())
}

export default function TvForm({ provider }: { provider: string }) {
  const providerName = formatProvider(provider)

  return (
    <PaymentForm
      title={`Pay ${providerName} Subscription`}
      subtitle="Renew TV packages and manage smartcards."
      badge="Entertainment"
      ctaLabel="Pay subscription"
      fields={[
        {
          id: 'smartcard',
          label: 'Smartcard / IUC number',
          placeholder: 'Enter smartcard number',
        },
        {
          id: 'package',
          label: 'Package',
          kind: 'select',
          options: [
            { label: 'Basic', value: 'basic' },
            { label: 'Smart', value: 'smart' },
            { label: 'Premium', value: 'premium' },
          ],
        },
        {
          id: 'amount',
          label: 'Amount',
          type: 'number',
          placeholder: '₦9,800',
        },
      ]}
    />
  )
}
