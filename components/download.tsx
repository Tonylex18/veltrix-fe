import { Button } from '@/components/ui/button'
import { Download, Apple } from 'lucide-react'

export default function DownloadSection() {
  return (
    <section className="py-20 bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-3xl p-8 lg:p-16 overflow-hidden relative">
          {/* Background accent */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 right-10 w-40 h-40 bg-blue-500 rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-block mb-4 p-3 bg-slate-800 rounded-lg">
                <Download className="w-6 h-6 text-yellow-400" />
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Download <span className="text-yellow-400">VerifyASAP</span>
              </h2>

              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Get the app and enjoy seamless SMS verification, airtime top-ups, and bill payments on the go.
              </p>

              {/* Buttons */}
              <div className="flex gap-4">
                <Button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-6 flex items-center gap-2">
                  <Download className="w-5 h-5" />
                  Google Play
                </Button>
                <Button className="border border-slate-600 hover:border-slate-500 text-white bg-transparent px-6 py-6 flex items-center gap-2">
                  <Apple className="w-5 h-5" />
                  App Store
                </Button>
              </div>
            </div>

            {/* Right - Phone Image */}
            <div className="hidden lg:flex justify-center">
              <div className="relative w-48 h-96 bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border-8 border-slate-700 shadow-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-64 bg-gradient-to-b from-yellow-400 to-yellow-500 rounded-2xl opacity-50 flex items-center justify-center">
                    <span className="text-slate-800 font-bold">App Screen</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
