import { MessageSquare, Smartphone, Globe, Tv, Zap, Hash, Gift, Headphones } from 'lucide-react'

const features = [
  {
    title: 'SMS Verification',
    description: 'Receive instant SMS codes for any platform',
    icon: MessageSquare,
  },
  {
    title: 'Airtime & Data',
    description: 'Top-up airtime and data bundles instantly',
    icon: Smartphone,
  },
  {
    title: 'International Airtime',
    description: 'Send airtime across borders effortlessly',
    icon: Globe,
  },
  {
    title: 'TV & Utilities',
    description: 'Pay DStv, GOtv, and Startimes subscriptions',
    icon: Tv,
  },
  {
    title: 'Electricity Bills',
    description: 'Purchase prepaid and postpaid tokens',
    icon: Zap,
  },
  {
    title: 'Virtual Numbers',
    description: 'Get temporary or permanent virtual numbers',
    icon: Hash,
  },
  {
    title: 'Referral & Rewards',
    description: 'Earn cash by referring friends',
    icon: Gift,
  },
  {
    title: '24/7 Support',
    description: 'Real human support whenever you need it',
    icon: Headphones,
  },
]

export default function Features() {
  return (
    <section className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-yellow-400">Features</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need in one powerful platform.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-yellow-400/50 transition group"
              >
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center group-hover:bg-yellow-400/10 transition">
                    <Icon className="w-8 h-8 text-yellow-400" />
                  </div>
                </div>
                <h3 className="text-white font-semibold text-center mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm text-center">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
