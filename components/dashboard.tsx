import { MessageSquare, Zap, Users, TrendingUp } from 'lucide-react'

export default function Dashboard() {
  return (
    <section className="py-20 bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            App <span className="text-yellow-400">Dashboard</span>
          </h2>
          <p className="text-gray-400 text-lg">
            A clean, powerful dashboard at your fingertips.
          </p>
        </div>

        {/* Dashboard Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-3xl p-8 lg:p-12">
          {/* Wallet Section */}
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-8">
            <p className="text-gray-400 text-sm mb-2">Wallet Balance</p>
            <p className="text-white text-4xl font-bold">₦50,230.00</p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <ActionButton icon={MessageSquare} label="Buy SMS" />
            <ActionButton icon={Zap} label="Pay Bills" />
            <ActionButton icon={Users} label="Referrals" />
            <ActionButton icon={TrendingUp} label="Top Up" />
          </div>

          {/* Recent Transactions */}
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
            <h3 className="text-white font-semibold mb-6">Recent Transactions</h3>
            <div className="space-y-4">
              {[
                { service: 'WhatsApp SMS', amount: '-N50', status: 'sent' },
                { service: 'Referral Bonus', amount: '+N500', status: 'received' },
                { service: 'DSTV Subscription', amount: '-N2,900', status: 'sent' },
              ].map((tx, idx) => (
                <div key={idx} className="flex items-center justify-between py-3 border-b border-slate-700 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-700 rounded-full"></div>
                    <span className="text-gray-300">{tx.service}</span>
                  </div>
                  <span className={`font-semibold ${tx.status === 'received' ? 'text-yellow-400' : 'text-red-400'}`}>
                    {tx.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ActionButton({ icon: Icon, label }: { icon: any; label: string }) {
  return (
    <button className="bg-slate-700 hover:bg-slate-600 border border-slate-600 rounded-lg py-4 px-3 flex flex-col items-center gap-2 transition group">
      <Icon className="w-6 h-6 text-yellow-400 group-hover:scale-110 transition" />
      <span className="text-gray-300 text-sm font-medium">{label}</span>
    </button>
  )
}
