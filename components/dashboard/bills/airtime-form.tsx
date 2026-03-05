import PaymentForm from '@/components/dashboard/payment-form'

const providerLabels: Record<string, string> = {
  airtel: 'Airtel',
  mtn: 'MTN',
  glo: 'Glo',
  '9mobile': '9mobile',
  international: 'International Airtime',
}

function formatProvider(slug: string) {
  return providerLabels[slug] ?? slug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())
}

export default function AirtimeForm({ provider }: { provider: string }) {
  const providerName = formatProvider(provider)

  return (
    <PaymentForm
      title={`Purchase ${providerName} Airtime`}
      subtitle="Recharge instantly and get confirmation within seconds."
      badge="Instant"
      ctaLabel="Purchase airtime"
      fields={[
        {
          id: 'phone',
          label: 'Phone number',
          type: 'tel',
          placeholder: 'e.g. 08011111111',
          helper: 'Enter the recipient mobile number.',
        },
        {
          id: 'amount',
          label: 'Amount',
          type: 'number',
          placeholder: '₦1,000',
        },
        {
          id: 'note',
          label: 'Reference note',
          placeholder: 'Optional label for this recharge',
        },
      ]}
    />
  )
}
