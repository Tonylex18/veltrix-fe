import { Button } from '@/components/ui/button'
import { Copy, Users, Wallet } from 'lucide-react'

export default function ReferEarn() {
  return (
    <section className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-yellow-400" />
            Refer & <span className="text-yellow-400">Earn</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Share your unique link and earn quick cash every time your friends use VerifyASAP.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image Placeholder */}
          <div className="hidden lg:block">
            <div className="aspect-square bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl border border-slate-700 flex items-center justify-center">
              <div className="text-center">
                <div className="inline-block w-40 h-56 bg-gradient-to-b from-slate-800 to-slate-700 rounded-xl shadow-2xl">
                  <div className="h-full flex flex-col items-center justify-center">
                    <div className="w-20 h-20 bg-yellow-400 rounded-lg opacity-50 mb-4"></div>
                    <p className="text-gray-400 text-xs">Person holding cash</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div>
            {/* Referral Link Box */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
              <label className="text-gray-400 text-sm mb-3 block">Your Referral Link</label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value="https://verifyasap.com/ref/user123"
                  readOnly
                  className="flex-1 bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-yellow-400"
                />
                <Button className="bg-yellow-400 hover:bg-yellow-500 text-black p-3">
                  <Copy className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Users className="w-5 h-5 text-yellow-400" />
                  <span className="text-gray-400 text-sm">Referrals</span>
                </div>
                <p className="text-white text-3xl font-bold">24</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Wallet className="w-5 h-5 text-yellow-400" />
                  <span className="text-gray-400 text-sm">Earnings</span>
                </div>
                <p className="text-white text-3xl font-bold">N4,800</p>
              </div>
            </div>

            {/* Earnings Boxes */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center">
                <p className="text-yellow-400 text-2xl font-bold">N200</p>
                <p className="text-gray-400 text-sm">Per Referral</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center">
                <p className="text-yellow-400 text-2xl font-bold">Unlimited</p>
                <p className="text-gray-400 text-sm">Referrals</p>
              </div>
            </div>

            {/* Withdraw Button */}
            <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-6 text-lg">
              Withdraw Earnings
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
