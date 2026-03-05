import type { ReactNode } from 'react'
import DashboardHeader from '@/components/dashboard/header'
import DashboardSidebar from '@/components/dashboard/sidebar'

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <DashboardSidebar />
        <main className="flex-1">
          <DashboardHeader />
          {children}
        </main>
      </div>
    </div>
  )
}
