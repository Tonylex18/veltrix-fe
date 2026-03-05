'use client'

import Navigation from '@/components/navigation'
import Hero from '@/components/hero'
import PlatformPricing from '@/components/platform-pricing'
import Features from '@/components/features'
import WhyDifferent from '@/components/why-different'
import CustomerReviews from '@/components/customer-reviews'
import UtilityBills from '@/components/utility-bills'
import PrivacySection from '@/components/privacy-section'
import Dashboard from '@/components/dashboard'
import Footer from '@/components/footer'
import FadeInSection from '@/components/fade-in-section'

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950">
      <Navigation />
      <FadeInSection>
        <Hero />
      </FadeInSection>
      <FadeInSection delay={80}>
        <PlatformPricing />
      </FadeInSection>
      <FadeInSection delay={120}>
        <Features />
      </FadeInSection>
      <FadeInSection delay={160}>
        <WhyDifferent />
      </FadeInSection>
      <FadeInSection delay={200}>
        <CustomerReviews />
      </FadeInSection>
      <FadeInSection delay={240}>
        <UtilityBills />
      </FadeInSection>
      <FadeInSection delay={280}>
        <PrivacySection />
      </FadeInSection>
      <FadeInSection delay={320}>
        <Dashboard />
      </FadeInSection>
      <Footer />
    </main>
  )
}
