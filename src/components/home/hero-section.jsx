"use client"
import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowRight } from "lucide-react"
import { H1, Paragraph } from "@/components/ui/typography"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/ui/section"
import LightRays from "@/components/ui/lightrays"

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const heroRef = useRef(null)

  useEffect(() => {
    // Hero background parallax
    gsap.to(heroRef.current, {
      backgroundPosition: "50% 100%",
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    })
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <div
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div> */}
      <div className=" absolute inset-0 w-full h-screen opacity-80">
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffff"
          raysSpeed={0.5}
          lightSpread={12}
          rayLength={3}
          // saturation={2}
          followMouse={false}
          mouseInfluence={0}
          noiseAmount={0.2}
          distortion={0.2}
          fadeDistance={0.8}
          className="custom-rays"
        // pulsating={true}
        />

      </div>
      {/* <div className=" absolute inset-0 w-full h-screen">
        <LightRays
          raysOrigin="bottom-left"
          raysColor="#155dfc"
          raysSpeed={0.5}
          lightSpread={12}
          rayLength={3}
          fadeDistance={0.5}
          // saturation={2}
          followMouse={false}
          mouseInfluence={0}
          noiseAmount={0.2}
          distortion={0.2}
          className="custom-rays"
        />
      </div>
      <div className=" absolute inset-0 w-full h-screen">
        <LightRays
          raysOrigin="bottom-right"
          raysColor="#155dfc"
          raysSpeed={0.5}
          lightSpread={12}
          rayLength={3}
          fadeDistance={0.5}
          // saturation={2}
          followMouse={false}
          mouseInfluence={0}
          noiseAmount={0.2}
          distortion={0.2}
          className="custom-rays"
        />
      </div> */}
      <motion.div
        className="max-w-7xl mx-auto px-4 md:px-8 text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <H1 className="mb-6">
            Your Website. Your Content. Your Growth — All in One Place.
          </H1>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Paragraph className="text-gray-600 mb-8 max-w-3xl mx-auto">
            Websites, Social Content, and Growth Bundles — all in one place.
          </Paragraph>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          variants={itemVariants}
        >
          <Button variant="white" text="Get Started" />
          <Button variant="glass" text="See Packages" />
        </motion.div>
      </motion.div>
    </div>
  )
}
