import HeroSection from "@/components/home/hero-section"
import WhyCluvionSection from "@/components/home/why-cluvion-section"
import PortfolioSection from "@/components/home/portfolio-section"
import PricingSection from "@/components/home/pricing-section"
import CtaBanner from "@/components/cta-banner"
import Footer from "@/components/footer"
import ServicesComponent from "@/components/home/services"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <div className="bg-background w-full">
        <WhyCluvionSection />
      </div>
      <ServicesComponent />
      <PortfolioSection />
      <PricingSection />
      {/* <CtaBanner /> */}
    </div>
  )
}
