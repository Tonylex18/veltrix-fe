import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

export default function Navigation() {
  return (
    <nav className="fixed top-0 w-full bg-slate-950 border-b border-slate-800 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-yellow-400 rounded flex items-center justify-center">
              <Check className="w-5 h-5 text-black font-bold" />
            </div>
            <span className="text-white font-bold text-xl">Veltrix</span>
          </div>

          {/* Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-400 hover:text-white transition">Features</a>
            <a href="#" className="text-gray-400 hover:text-white transition">Pricing</a>
            <a href="#" className="text-gray-400 hover:text-white transition">Referrals</a>
            <a href="#" className="text-gray-400 hover:text-white transition">Download</a>
            <a href="#" className="text-gray-400 hover:text-white transition">About</a>
            <a href="#" className="text-gray-400 hover:text-white transition">FAQs</a>
          </div>

          {/* Get Started Button */}
          <Button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold">
            Get Started
          </Button>
        </div>
      </div>
    </nav>
  )
}
