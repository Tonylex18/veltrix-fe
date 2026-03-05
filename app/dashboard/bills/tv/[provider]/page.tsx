import TvForm from '@/components/dashboard/bills/tv-form'

type PageProps = {
  params: { provider: string }
}

export default function DashboardTvProviderPage({ params }: PageProps) {
  return <TvForm provider={params.provider} />
}
