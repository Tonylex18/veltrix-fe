import ProviderSelect from '@/components/dashboard/provider-select'

const providers = [
  {
    name: 'Ikeja Electric',
    description: 'Prepaid and postpaid electricity top-ups.',
    slug: 'ikeja',
  },
  {
    name: 'Eko Electric',
    description: 'Fast payments for Eko distribution.',
    slug: 'eko',
  },
  {
    name: 'Abuja Electric',
    description: 'Power bills for Abuja customers.',
    slug: 'abuja',
  },
  {
    name: 'Kano Electric',
    description: 'Pay Kano electricity bills online.',
    slug: 'kano',
  },
]

export default function ElectricityProviderSelect() {
  return (
    <ProviderSelect
      title="Select Electricity Provider"
      description="Choose the distribution company you want to pay."
      providers={providers}
      basePath="/dashboard/bills/electricity"
    />
  )
}
