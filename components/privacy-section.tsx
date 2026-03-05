import { Lock, Eye, Shield } from 'lucide-react'

export default function PrivacySection() {
  return (
    <section className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <div className="inline-block mb-8 px-4 py-2 bg-slate-800 border border-slate-700 rounded-full">
              <span className="text-yellow-400 text-sm font-medium">🔒 Privacy First</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Protect Your <span className="text-yellow-400">Privacy</span>
            </h2>

            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Keep your data safe and secure. Our users love the peace of mind that comes with being protected by VerifyASAP. 💙
            </p>

            {/* Features */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center flex-shrink-0">
                  <Lock className="w-5 h-5 text-yellow-400" />
                </div>
                <span className="text-gray-300">Encrypted</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center flex-shrink-0">
                  <Eye className="w-5 h-5 text-yellow-400" />
                </div>
                <span className="text-gray-300">Anonymous</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-yellow-400" />
                </div>
                <span className="text-gray-300">Protected</span>
              </div>
            </div>
          </div>

          {/* Right - Card */}
          <div>
            <div className="bg-gradient-to-br from-blue-900/30 to-slate-900 border border-slate-800 rounded-2xl p-8">
              <div className="flex justify-center mb-8">
                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center">
                  <Shield className="w-10 h-10 text-yellow-400" />
                </div>
              </div>
              <h3 className="text-white text-2xl font-bold text-center mb-4">
                Your Data is Safe
              </h3>
              <p className="text-gray-400 text-center">
                End-to-end encryption on all transactions and personal data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
