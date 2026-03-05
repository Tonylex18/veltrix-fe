import DataForm from '@/components/dashboard/bills/data-form'

type PageProps = {
  params: { provider: string }
}

export default function DashboardDataProviderPage({ params }: PageProps) {
  return <DataForm provider={params.provider} />
}
