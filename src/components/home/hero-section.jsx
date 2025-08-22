"use client"
import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowRight } from "lucide-react"
import { H1, Paragraph } from "@/components/ui/typography"
import { PrimaryButton, SecondaryButton } from "@/components/ui/button"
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
      <div className=" absolute inset-0 w-full h-screen">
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
          className="custom-rays"
        />

      </div>
      <motion.div
        className="max-w-7xl mx-auto px-4 md:px-8 text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <H1 className="mb-6">
            Affordable Creative
            <br />
            <span className="bg-white bg-clip-text text-transparent">
              Digital Solutions
            </span>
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
          <PrimaryButton>
            Get Started
            <ArrowRight className="ml-2 h-5 w-5" />
          </PrimaryButton>
          <SecondaryButton className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50">
            See Packages
          </SecondaryButton>
        </motion.div>
      </motion.div>
    </div>
  )
}
