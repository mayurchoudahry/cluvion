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
import { TextEffect } from "@/components/ui/text-effect"
import { AnimatedGroup } from "@/components/ui/animated-group"

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const heroRef = useRef(null)
  const transitionVariants = {
    item: {
      hidden: {
        opacity: 0,
        filter: 'blur(12px)',
        y: 12,
      },
      visible: {
        opacity: 1,
        filter: 'blur(0px)',
        y: 0,
        transition: {
          type: 'spring',
          bounce: 0.3,
          duration: 1.5,
        },
      },
    },
  }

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
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      filter: "blur(10px)"
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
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
          rayLength={2}
          // saturation={2}
          followMouse={false}
          mouseInfluence={0}
          noiseAmount={0.2}
          distortion={0.2}
          fadeDistance={1}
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
        <TextEffect
          preset="fade-in-blur"
          speedSegment={0.3}
          as="h1"
          className="text-balance font-medium text-6xl md:text-7xl xl:text-[5.25rem]">
          Because Ordinary Doesn&apos;t Get Noticed
        </TextEffect>
        <TextEffect
          per='char'
          speedReveal={3} 
          speedSegment={0.3}
          delay={0.5}
          preset='blur'
          className="mx-auto mt-4 mb-8 lg:mt-6 lg:mb-14 max-w-xl  text-lg">
          Cluvion helps ambitious businesses break the scroll, own their presence, and build growth that feels premium.
        </TextEffect>
        {/* <TextEffect
          per="line"
          preset="fade-in-blur"
          speedSegment={0.3}
          delay={0.5}
          as="p"
          className="mx-auto mt-4 mb-8 lg:mt-6 lg:mb-14 max-w-xl  text-lg">
          Cluvion helps ambitious businesses break the scroll, own their presence, and build growth that feels premium.
        </TextEffect> */}
        {/* <motion.div variants={itemVariants}>
          <H1 className="mb-3">
            Because Ordinary Doesn’t Get Noticed.
          </H1>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Paragraph className="text-gray-600 mb-8 max-w-3xl mx-auto">
            Cluvion helps ambitious businesses break the scroll, own their presence, and build growth that feels premium.</Paragraph>
        </motion.div> */}
        <AnimatedGroup
          variants={{
            container: {
              visible: {
                transition: {
                  staggerChildren: 0.05,
                  delayChildren: 0.75,
                },
              },
            },
            ...transitionVariants,
          }}>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={itemVariants}
          >
            {/* <Button variant="white" text="Get Started" /> */}
            <Button variant="glass" text="Book A 15-Min Call" />
          </motion.div>
        </AnimatedGroup>

      </motion.div>
    </div>
  )
}
