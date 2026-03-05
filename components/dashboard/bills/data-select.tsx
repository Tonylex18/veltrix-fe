import ProviderSelect from '@/components/dashboard/provider-select'

const providers = [
  {
    name: 'MTN Data',
    description: 'Weekly and monthly data bundles for MTN.',
    slug: 'mtn',
  },
  {
    name: 'Airtel Data',
    description: 'Flexible bundles for Airtel subscribers.',
    slug: 'airtel',
  },
  {
    name: 'Glo Data',
    description: 'Affordable bundles for Glo lines.',
    slug: 'glo',
  },
  {
    name: '9mobile Data',
    description: 'Top-up 9mobile data plans with ease.',
    slug: '9mobile',
  },
]

export default function DataProviderSelect() {
  return (
    <ProviderSelect
      title="Select Data Provider"
      description="Choose the network for data bundle purchase."
      providers={providers}
      basePath="/dashboard/bills/data"
    />
  )
}
