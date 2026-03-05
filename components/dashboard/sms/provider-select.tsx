import ProviderSelect from '@/components/dashboard/provider-select'

const providers = [
  {
    name: 'Alcatraz',
    description: 'Global verification with coverage across 180+ countries.',
    slug: 'alcatraz',
    badge: 'Popular',
  },
  {
    name: 'Blackout',
    description: 'Fast US-focused routes with instant number delivery.',
    slug: 'blackout',
  },
  {
    name: 'Pulse',
    description: 'Premium verification with auto-rotation and retries.',
    slug: 'pulse',
  },
  {
    name: 'Nimbus',
    description: 'Reliable verification for high-volume campaigns.',
    slug: 'nimbus',
  },
]

export default function SmsProviderSelect() {
  return (
    <ProviderSelect
      title="Select SMS Provider"
      description="Choose the verification partner that fits your routing needs."
      providers={providers}
      basePath="/dashboard/sms-verification"
    />
  )
}
