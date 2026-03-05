import { Zap, Lock, Layers, MessageSquare } from 'lucide-react'

const reasons = [
  {
    title: 'Speed You Can Feel',
    description: 'Instant SMS delivery and fast transaction processing, no delays, no waiting.',
    icon: Zap,
  },
  {
    title: 'Simple & Secure',
    description: 'Clean interface, smooth flow, and protected transactions you can trust.',
    icon: Lock,
  },
  {
    title: 'All-in-One Convenience',
    description: 'SMS verification, airtime, data, TV, utilities — everything in one place.',
    icon: Layers,
  },
  {
    title: 'Real Human Support',
    description: 'Responsive customer support that actually replies and resolves issues fast.',
    icon: MessageSquare,
  },
]

export default function WhyDifferent() {
  return (
    <section className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Are We <span className="text-yellow-400">Different?</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Built for speed, security, and simplicity.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon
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
                <h3 className="text-white font-semibold text-center mb-3">{reason.title}</h3>
                <p className="text-gray-400 text-sm text-center">{reason.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
