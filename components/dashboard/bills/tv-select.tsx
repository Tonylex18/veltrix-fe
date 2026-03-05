import ProviderSelect from '@/components/dashboard/provider-select'

const providers = [
  {
    name: 'DSTV',
    description: 'Pay DSTV subscriptions and renewals.',
    slug: 'dstv',
  },
  {
    name: 'GOTV',
    description: 'Activate GOTV packages instantly.',
    slug: 'gotv',
  },
  {
    name: 'Startimes',
    description: 'Recharge Startimes TV plans.',
    slug: 'startimes',
  },
]

export default function TvProviderSelect() {
  return (
    <ProviderSelect
      title="Select TV Provider"
      description="Choose a TV subscription service to pay."
      providers={providers}
      basePath="/dashboard/bills/tv"
    />
  )
}
