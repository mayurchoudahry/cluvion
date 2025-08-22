"use client"
import { motion } from "framer-motion"
import { H2, Paragraph, SmallText } from '@/components/ui/typography'
import { Section } from '@/components/ui/section'

export default function PortfolioSection() {
  const portfolioItems = [
    {
      id: 1,
      title: "TechStart Website",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=400&fit=crop&crop=center",
      gradient: "from-blue-500 to-purple-600"
    },
    {
      id: 2,
      title: "Brand Identity Pack",
      category: "Brand Design",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=400&fit=crop&crop=center",
      gradient: "from-pink-500 to-rose-600"
    },
    {
      id: 3,
      title: "Social Media Campaign",
      category: "Social Content",
      image: "https://images.unsplash.com/photo-1611262588024-d12430b98920?w=400&h=400&fit=crop&crop=center",
      gradient: "from-green-500 to-teal-600"
    },
    {
      id: 4,
      title: "E-commerce Platform",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=400&fit=crop&crop=center",
      gradient: "from-orange-500 to-red-600"
    },
    {
      id: 5,
      title: "Mobile App Design",
      category: "UI/UX Design",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=400&fit=crop&crop=center",
      gradient: "from-purple-500 to-indigo-600"
    },
    {
      id: 6,
      title: "Marketing Materials",
      category: "Brand Design",
      image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=400&h=400&fit=crop&crop=center",
      gradient: "from-cyan-500 to-blue-600"
    }
  ]

  return (
    <Section className="bg-gray-50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <H2 className="text-gray-900 mb-4">Our Work</H2>
        <Paragraph className="text-gray-600 max-w-2xl mx-auto">
          See what we've created for our amazing clients across different industries and project types.
        </Paragraph>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {portfolioItems.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="relative group overflow-hidden rounded-2xl aspect-square bg-white shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div 
              className="absolute inset-0 bg-gradient-to-br opacity-20"
              style={{
                backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))`,
              }}
            />
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:opacity-60 transition-opacity duration-300"
              style={{ backgroundImage: `url(${item.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="absolute bottom-6 left-6 right-6 text-white"
            >
              <h4 className="text-lg font-semibold mb-1">{item.title}</h4>
              <SmallText className="text-gray-200">{item.category}</SmallText>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
