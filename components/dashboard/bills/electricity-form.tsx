import PaymentForm from '@/components/dashboard/payment-form'

const providerLabels: Record<string, string> = {
  ikeja: 'Ikeja Electric',
  eko: 'Eko Electric',
  abuja: 'Abuja Electric',
  kano: 'Kano Electric',
}

function formatProvider(slug: string) {
  return providerLabels[slug] ?? slug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())
}

export default function ElectricityForm({ provider }: { provider: string }) {
  const providerName = formatProvider(provider)

  return (
    <PaymentForm
      title={`Pay ${providerName} Bill`}
      subtitle="Validate meter details before making a payment."
      badge="Utility"
      ctaLabel="Pay electricity"
      fields={[
        {
          id: 'meter',
          label: 'Meter number',
          placeholder: 'Enter meter number',
        },
        {
          id: 'type',
          label: 'Meter type',
          kind: 'select',
          options: [
            { label: 'Prepaid', value: 'prepaid' },
            { label: 'Postpaid', value: 'postpaid' },
          ],
        },
        {
          id: 'amount',
          label: 'Amount',
          type: 'number',
          placeholder: '₦5,000',
        },
        {
          id: 'customer',
          label: 'Customer name',
          placeholder: 'Auto-filled after validation',
          helper: 'We will confirm the customer name before charging.',
        },
      ]}
    />
  )
}
