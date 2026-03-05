import { MessageSquare, Lock, Heart, Send, Instagram, Twitter, Music, Facebook } from 'lucide-react'

const platforms = [
  { name: 'WhatsApp', price: 'N800', icon: MessageSquare },
  { name: 'Signal', price: 'N1,000', icon: Lock },
  { name: 'POF', price: 'N700', icon: Heart },
  { name: 'Telegram', price: 'N800', icon: Send },
  { name: 'Instagram', price: 'N900', icon: Instagram },
  { name: 'Twitter/X', price: 'N850', icon: Twitter },
  { name: 'TikTok', price: 'N950', icon: Music },
  { name: 'Facebook', price: 'N750', icon: Facebook },
]

export default function PlatformPricing() {
  return (
    <section className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Platform <span className="text-yellow-400">Pricing</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Transparent pricing for SMS verification on all major platforms.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {platforms.map((platform, idx) => {
            const Icon = platform.icon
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
                <h3 className="text-white font-semibold text-center mb-2">{platform.name}</h3>
                <p className="text-yellow-400 text-2xl font-bold text-center">{platform.price}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
