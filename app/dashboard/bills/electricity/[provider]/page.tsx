import ElectricityForm from '@/components/dashboard/bills/electricity-form'

type PageProps = {
  params: { provider: string }
}

export default function DashboardElectricityProviderPage({ params }: PageProps) {
  return <ElectricityForm provider={params.provider} />
}
