import HeroSection from "@/components/home/hero-section"
import WhyCluvionSection from "@/components/home/why-cluvion-section"
import PortfolioSection from "@/components/home/portfolio-section"
import PricingSection from "@/components/home/pricing-section"
import CtaBanner from "@/components/cta-banner"
import Footer from "@/components/footer"
import ServicesComponent from "@/components/home/services"
import ServicesComponent1 from "@/components/home/services1"
import LogoCloud from "@/components/home/logo-cloud"
import ReelShow from "@/components/reelshow"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      {/* <WhyCluvionSection /> */}
      <ServicesComponent />
      {/* <ServicesComponent1 /> */}
      <ReelShow />
      <PortfolioSection />
      <PricingSection />
      {/* <CtaBanner /> */}
    </div>
  )
}
