import ForeignAirtimeForm from '@/components/dashboard/bills/foreign-airtime-form'

type PageProps = {
  params: { provider: string }
}

export default function DashboardForeignAirtimeProviderPage({ params }: PageProps) {
  return <ForeignAirtimeForm provider={params.provider} />
}
