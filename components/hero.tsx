import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-linear-to-b from-slate-950 to-slate-900 pt-32 pb-20 overflow-hidden">
      {/* Background gradient accent */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left relative">
          
            {/* Badge */}
            <div className="inline-block mb-8 px-4 py-2 bg-slate-800 border border-slate-700 rounded-full">
              <span className="text-yellow-400 text-sm font-medium">• Built for modern payments and cards</span>
            </div>
            <div className="absolute inset-0 -z-10 mx-auto h-40 w-40 rounded-full bg-yellow-300/40 blur-3xl sm:h-48 sm:w-48" />

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              <span className="text-yellow-400">Veltrix,</span> the smart way to manage cards, wallets, and everyday payments in one place.
            </h1>
            <div className='relative'>

            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Issue virtual cards, track spending, set limits, and pay with confidence. Veltrix gives you clear control, fast setup, and a secure dashboard built for teams and individuals.
            </p>

            {/* Buttons */}
            <div className="flex justify-center gap-4 lg:justify-start">
              <Button
                asChild
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-8 py-6 text-lg"
              >
                <Link href="/signup">Create Your Veltrix</Link>
              </Button>
            </div>
            <div className="absolute inset-0 -z-10 mx-auto h-40 w-40 rounded-full bg-yellow-300/40 blur-3xl sm:h-48 sm:w-48" />
            </div>
          </div>

          {/* Right Content - Image Placeholder */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative text-center">
              <div className="absolute inset-0 -z-10 mx-auto h-44 w-44 rounded-full bg-yellow-300/60 blur-[70px] sm:h-56 sm:w-56 animate-glow-beam" />
              <img
                src="/heroimage.png"
                alt="AllCard platform preview"
                className="h-full w-56 object-contain sm:h-full sm:w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
