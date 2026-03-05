import SmsProviderForm from '@/components/dashboard/sms/provider-form'

type PageProps = {
  params: { provider: string }
}

export default function DashboardSmsProviderPage({ params }: PageProps) {
  return <SmsProviderForm provider={params.provider} />
}
