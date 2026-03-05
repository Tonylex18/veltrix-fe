import { Calendar, Receipt, Send } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import FadeInSection from '@/components/fade-in-section'

const payments = [
  {
    vendor: 'Notion',
    purpose: 'Workspace renewal',
    amount: '$480.00',
    status: 'Approved',
    date: 'Today · 2:40 PM',
  },
  {
    vendor: 'Remote Payroll',
    purpose: 'Contractor payouts',
    amount: '$9,200.00',
    status: 'Pending',
    date: 'Tomorrow · 9:00 AM',
  },
  {
    vendor: 'Zendesk',
    purpose: 'Support suite',
    amount: '$1,150.00',
    status: 'Scheduled',
    date: 'Mar 01 · 8:00 AM',
  },
]

const approvals = [
  {
    name: 'Marketing spend request',
    limit: '$3,500',
    owner: 'J. Porter',
  },
  {
    name: 'Vendor payment approval',
    limit: '$12,000',
    owner: 'L. Knight',
  },
]

export default function PaymentsPage() {
  return (
    <div className="space-y-8 px-6 py-8 lg:px-10">
      <FadeInSection>
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold">Scheduled payments</h2>
              <p className="text-sm text-slate-500">Plan payouts and bill runs.</p>
            </div>
            <Button className="bg-slate-900 text-white hover:bg-slate-800">
              <Send className="h-4 w-4" />
              New payment
            </Button>
          </div>
          <div className="mt-6 space-y-4">
            {payments.map((payment) => (
              <div
                key={`${payment.vendor}-${payment.amount}`}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{payment.vendor}</p>
                  <p className="text-xs text-slate-500">{payment.purpose}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-900">{payment.amount}</p>
                  <p className="text-xs text-slate-500">{payment.date}</p>
                </div>
                <Badge
                  className={
                    payment.status === 'Approved'
                      ? 'bg-emerald-100 text-emerald-700'
                      : payment.status === 'Pending'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-indigo-100 text-indigo-700'
                  }
                >
                  {payment.status}
                </Badge>
              </div>
            ))}
          </div>
        </section>
      </FadeInSection>

      <FadeInSection delay={120}>
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Approval queue</h3>
            <Button variant="outline" className="border-slate-200">
              <Calendar className="h-4 w-4" />
              View calendar
            </Button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {approvals.map((approval) => (
              <div key={approval.name} className="rounded-2xl border border-slate-100 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-900">{approval.name}</p>
                  <Badge className="bg-amber-100 text-amber-700">Needs review</Badge>
                </div>
                <p className="mt-2 text-sm text-slate-500">Owner: {approval.owner}</p>
                <p className="mt-3 text-lg font-semibold text-slate-900">{approval.limit}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
            <Receipt className="mb-2 h-4 w-4" />
            Payments will post once approvals are completed.
          </div>
        </section>
      </FadeInSection>
    </div>
  )
}
