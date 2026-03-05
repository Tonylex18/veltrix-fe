import AirtimeForm from '@/components/dashboard/bills/airtime-form'

type PageProps = {
  params: { provider: string }
}

export default function DashboardAirtimeProviderPage({ params }: PageProps) {
  return <AirtimeForm provider={params.provider} />
}
