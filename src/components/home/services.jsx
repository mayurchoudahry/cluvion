"use client"
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { H2 } from '@/components/ui/typography';
import { SectionHeadingDark } from '@/components/ui/section-heading'
import Section from '../ui/section';
const ServicesComponent = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(null);

  const services = [
    {
      id: 1,
      title: "Brand Identity",
      number: "1",
      description: "We craft cohesive brand systems that communicate who you are with clarity and intention, from the core idea to every visual expression.",
      tags: ["Logo Design", "Visual Identity Systems", "Brand Guidelines", "Typography & Color Systems", "Naming & Tone of Voice", "Brand Strategy"],
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=1000&auto=format&fit=crop",
      iconImage: "https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=100&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Digital Design",
      number: "2",
      description: "Creating digital experiences that engage users and drive results through thoughtful interface design and user experience optimization.",
      tags: ["Website Design", "UI/UX Design", "Mobile App Design", "E-commerce Design", "Landing Pages", "Digital Prototyping"],
      image: "https://images.unsplash.com/photo-1559028006-448665bd7c7f?q=80&w=1000&auto=format&fit=crop",
      iconImage: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=100&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Art Direction",
      number: "3",
      description: "Developing creative vision and visual storytelling that brings your brand to life across all touchpoints and media.",
      tags: ["Creative Direction", "Photography Direction", "Campaign Concepts", "Visual Storytelling", "Content Strategy", "Brand Campaigns"],
      image: "https://images.unsplash.com/photo-1541462608143-67571c6738dd?q=80&w=1000&auto=format&fit=crop",
      iconImage: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=100&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "Strategy & Consulting",
      number: "4",
      description: "Strategic guidance to position your brand effectively in the market and create meaningful connections with your audience.",
      tags: ["Brand Strategy", "Market Research", "Competitive Analysis", "Brand Positioning", "Business Consulting", "Growth Strategy"],
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop",
      iconImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop"
    }
  ];

  const handleServiceClick = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <Section className='bg-black max-w-full'>
      <SectionHeadingDark
        subtitle="(What we offer)"
        title="Services"
        alignment="center"
        fadeEffect={true}
        fadeDirection="bottom"
      />
      <div className='flex justify-between items-center bg-gray-200 p-20 mx-12 rounded-3xl'>
        <div className="w-full">
          {/* Header */}
          <div className="flex items-center justify-between mb-6 ml-3 mt-3">
            <h1 className="text-gray-600">/Services</h1>
            <span className="text-gray-600 text-sm">(04)</span>
          </div>

          {/* Services List */}
          <div className="">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                className="relative overflow-hidden cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => handleServiceClick(index)}
              >
                {/* Animated Lines */}
                <motion.div
                  className="absolute inset-0 z-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Top line */}
                  {/* <motion.div
                    className="absolute top-0 left-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"
                    initial={{ width: 0, left: "50%" }}
                    animate={{
                      width: hoveredIndex === index ? "100%" : 0,
                      left: hoveredIndex === index ? "0%" : "50%"
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  /> */}

                  {/* Bottom line */}
                  <motion.div
                    className="absolute bottom-0 right-0 h-[1px] bg-gradient-to-l from-transparent via-gray-800 to-transparent"
                    initial={{ width: 0, right: "50%" }}
                    animate={{
                      width: hoveredIndex === index ? "100%" : 0,
                      right: hoveredIndex === index ? "0%" : "50%"
                    }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                  />
                </motion.div>

                <div className="relative z-10 flex items-center justify-between py-3">
                  {/* Left side content container */}
                  <div className="flex items-center relative">
                    {/* Image Div - Hidden by default, appears with fixed width on hover */}
                    <motion.div
                      className="w-30 h-16 rounded-2xl overflow-hidden absolute left-0 z-0"
                      animate={{
                        opacity: hoveredIndex === index ? 1 : 0, // Completely hidden, only visible on hover
                        scale: hoveredIndex === index ? 1 : 0.95,
                      }}
                      transition={{
                        duration: 0.8, // Slower animation for cooler effect
                        ease: [0.25, 0.1, 0.25, 1]
                      }}
                      style={{ width: '120px' }} // Fixed width
                    >
                      <img
                        src={service.iconImage}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>

                    {/* Text Div - Black background that reveals image when moved */}
                    <motion.div
                      className="cursor-pointer relative z-10 bg-gray-200 rounded-3xl p-2"
                      animate={{
                        x: hoveredIndex === index ? 144 : 0, // Same movement as before
                      }}
                      transition={{
                        duration: 0.8, // Slower text animation to match image
                        ease: [0.25, 0.1, 0.25, 1]
                      }}
                    >
                      <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tighter text-gray-800">
                        {service.title}
                      </h2>
                    </motion.div>
                  </div>

                  {/* Icon - Number/Plus/Cross based on state */}
                  <motion.div
                    className="text-right relative min-w-[80px] flex justify-end"
                    animate={{
                      x: hoveredIndex === index ? -20 : 0,
                    }}
                    transition={{
                      duration: 0.5,
                      ease: [0.25, 0.1, 0.25, 1]
                    }}
                  >
                    {/* Number - shown when not hovered and not expanded */}
                    <motion.span
                      className="text-6xl font-medium text-gray-600 absolute right-0 top-0"
                      animate={{
                        opacity: (hoveredIndex === index || expandedIndex === index) ? 0 : 1,
                        y: (hoveredIndex === index || expandedIndex === index) ? 10 : 0,
                      }}
                      transition={{
                        duration: 0.3,
                        ease: "easeOut"
                      }}
                    >
                      {service.number}
                    </motion.span>

                    {/* Plus/Cross icon - shown on hover or when expanded */}
                    <motion.span
                      className="text-6xl font-medium text-gray-600 relative"
                      animate={{
                        opacity: (hoveredIndex === index || expandedIndex === index) ? 1 : 0,
                        rotate: expandedIndex === index ? 45 : 0,
                        scale: (hoveredIndex === index || expandedIndex === index) ? 1 : 0.8,
                      }}
                      transition={{
                        duration: 0.3,
                        ease: "easeOut"
                      }}
                    >
                      +
                    </motion.span>
                  </motion.div>
                </div>

                {/* Accordion Content */}
                <AnimatePresence>
                  {expandedIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ 
                        duration: 0.4, 
                        ease: [0.25, 0.1, 0.25, 1],
                        opacity: { duration: 0.3 }
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pt-8 pb-4 pl-36">
                        <div className="flex items-start justify-between">
                          {/* Left side - Description */}
                          <div className="flex-1 pr-8">
                            <p className="text-gray-600 text-md leading-relaxed mb-6">
                              {service.description}
                            </p>
                          </div>
                          
                          {/* Right side - Tags */}
                          <div className="flex-1">
                            <div className="flex flex-wrap gap-2">
                              {service.tags.map((tag, tagIndex) => (
                                <span
                                  key={tagIndex}
                                  className="px-4 py-2 bg-white text-gray-700 text-xs rounded-full border border-gray-300"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>

  );
};

export default ServicesComponent;