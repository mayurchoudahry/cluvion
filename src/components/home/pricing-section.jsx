"use client"
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { H2, Paragraph } from '@/components/ui/typography'
import { PrimaryButton } from '@/components/ui/button'
import { Section } from '@/components/ui/section'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function PricingSection() {
  const plans = [
    {
      name: "Website",
      price: "$999",
      description: "Perfect for small businesses",
      features: ["Custom Design", "Responsive Layout", "SEO Optimization", "Contact Forms", "Basic Analytics"]
    },
    {
      name: "Social",
      price: "$499",
      description: "Boost your social presence",
      features: ["Content Strategy", "10 Posts/Month", "Story Templates", "Brand Guidelines", "Analytics Report"],
      popular: true
    },
    {
      name: "Bundle",
      price: "$1299",
      description: "Complete digital solution",
      features: ["Everything in Website", "Everything in Social", "Priority Support", "Monthly Consultations", "Growth Analytics"]
    }
  ]

  return (
    <Section className="bg-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <H2 className="text-gray-900 mb-4">Simple Pricing</H2>
        <Paragraph className="text-gray-600 max-w-2xl mx-auto">
          Choose the perfect plan for your business needs
        </Paragraph>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
            className="relative"
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </div>
              </div>
            )}
            <Card className={`h-full text-center ${plan.popular ? 'border-2 border-blue-500 shadow-xl' : 'border-0 shadow-lg'} rounded-2xl`}>
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-gray-900">{plan.name}</CardTitle>
                <div className="text-4xl font-bold text-gray-900 my-4">
                  {plan.price}
                  <span className="text-lg font-normal text-gray-600">/project</span>
                </div>
                <CardDescription className="text-gray-600">
                  {plan.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center justify-center text-gray-700">
                      <Check className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <PrimaryButton 
                  className={`w-full mt-6 ${plan.popular ? '' : 'bg-gray-900 hover:bg-gray-800'}`}
                >
                  Pick Plan
                </PrimaryButton>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
