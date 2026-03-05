import ProviderSelect from '@/components/dashboard/provider-select'

const providers = [
  {
    name: 'Airtel Airtime',
    description: 'Instant VTU recharge for Airtel numbers.',
    slug: 'airtel',
  },
  {
    name: 'MTN Airtime',
    description: 'Top-up MTN lines with real-time confirmation.',
    slug: 'mtn',
    badge: 'Fast',
  },
  {
    name: 'Glo Airtime',
    description: 'Recharge Glo lines with competitive rates.',
    slug: 'glo',
  },
  {
    name: '9mobile Airtime',
    description: 'Quick refills for 9mobile numbers.',
    slug: '9mobile',
  },
  {
    name: 'International Airtime',
    description: 'Send airtime to global destinations.',
    slug: 'international',
  },
]

export default function AirtimeProviderSelect() {
  return (
    <ProviderSelect
      title="Select Airtime Provider"
      description="Choose the mobile network you want to recharge."
      providers={providers}
      basePath="/dashboard/bills/airtime"
    />
  )
}
