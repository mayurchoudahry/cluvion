"use client"
import { useEffect } from "react"
import { motion } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Check } from "lucide-react"
import { H2, H3, Paragraph } from '@/components/ui/typography'
import { Section } from '@/components/ui/section'

gsap.registerPlugin(ScrollTrigger)

export default function WhyCluvionSection() {
  useEffect(() => {
    // Why Cluvion fade-in animation
    gsap.fromTo(".why-item", 
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".why-section",
          start: "top 80%",
          end: "bottom 20%"
        }
      }
    )
  }, [])

  const whyItems = [
    {
      title: "Affordable + Professional",
      description: "Get premium quality work without breaking the bank. Professional results at startup-friendly prices."
    },
    {
      title: "One-stop Shop (Web + Content)",
      description: "No need to juggle multiple agencies. We handle everything from websites to social media content."
    },
    {
      title: "Fast, Clean, Creative Execution",
      description: "Quick turnaround times with clean, modern designs that make your brand stand out."
    }
  ]

  return (
    <Section className="bg-background why-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <H2 className="text-gray-900 mb-4">Why Choose Cluvion?</H2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {whyItems.map((item, index) => (
          <div key={index} className="why-item text-center">
            <div className="mx-auto mb-4 p-3 bg-green-500 rounded-full w-fit">
              <Check className="h-6 w-6 text-white" />
            </div>
            <H3 className="text-gray-900 mb-3">{item.title}</H3>
            <Paragraph className="text-gray-600">{item.description}</Paragraph>
          </div>
        ))}
      </div>
    </Section>
  )
}
