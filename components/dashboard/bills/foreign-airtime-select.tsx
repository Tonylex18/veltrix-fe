import ProviderSelect from '@/components/dashboard/provider-select'

const providers = [
  {
    name: 'Africa Top-up',
    description: 'Airtime for major African carriers.',
    slug: 'africa',
  },
  {
    name: 'Europe Top-up',
    description: 'Recharge European carriers instantly.',
    slug: 'europe',
  },
  {
    name: 'Americas Top-up',
    description: 'Top-up LATAM and North America.',
    slug: 'americas',
  },
]

export default function ForeignAirtimeProviderSelect() {
  return (
    <ProviderSelect
      title="Select Foreign Airtime Provider"
      description="Send airtime to global destinations."
      providers={providers}
      basePath="/dashboard/bills/foreign-airtime"
    />
  )
}
