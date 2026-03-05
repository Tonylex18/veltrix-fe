import { Zap, Tv, Droplet } from 'lucide-react'

const utilities = [
  {
    title: 'Electricity',
    description: 'Buy prepaid & postpaid tokens',
    icon: Zap,
  },
  {
    title: 'TV Subscriptions',
    description: 'DStv, GOtv, Startimes & more',
    icon: Tv,
  },
  {
    title: 'Water Bills',
    description: 'Pay water utility bills easily',
    icon: Droplet,
  },
]

export default function UtilityBills() {
  return (
    <section className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Pay <span className="text-yellow-400">Utility Bills</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Settle your electricity, TV subscriptions, and other utilities quickly and securely.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {utilities.map((utility, idx) => {
            const Icon = utility.icon
            return (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-yellow-400/50 transition group text-center"
              >
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center group-hover:bg-yellow-400/10 transition">
                    <Icon className="w-8 h-8 text-yellow-400" />
                  </div>
                </div>
                <h3 className="text-white font-semibold mb-2">{utility.title}</h3>
                <p className="text-gray-400 text-sm">{utility.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
