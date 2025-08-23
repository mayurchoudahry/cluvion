"use client"
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { H2 } from '@/components/ui/typography';

const ServicesComponent = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const services = [
    {
      id: 1,
      title: "Brand Identity",
      number: "1",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=1000&auto=format&fit=crop",
      iconImage: "https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=100&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Digital Design",
      number: "2",
      image: "https://images.unsplash.com/photo-1559028006-448665bd7c7f?q=80&w=1000&auto=format&fit=crop",
      iconImage: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=100&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Art Direction",
      number: "3",
      image: "https://images.unsplash.com/photo-1541462608143-67571c6738dd?q=80&w=1000&auto=format&fit=crop",
      iconImage: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=100&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "Strategy & Consulting",
      number: "4",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop",
      iconImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop"
    }
  ];

  return (
    <div className="bg-black text-white min-h-screen p-8">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-16 ml-12">
          <H2>Services</H2>
          <span className="text-gray-600 text-sm">(04)</span>
        </div>

        {/* Services List */}
        <div className="space-y-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="relative overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="relative z-10 flex items-center justify-between py-4">
                {/* Left side content container */}
                <div className="flex items-center relative ml-12">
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
                    className="cursor-pointer relative z-10 bg-black h-16 rounded-l-2xl"
                    animate={{
                      x: hoveredIndex === index ? 144 : 0, // Same movement as before
                    }}
                    transition={{
                      duration: 0.8, // Slower text animation to match image
                      ease: [0.25, 0.1, 0.25, 1]
                    }}
                  >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">
                      {service.title}
                    </h2>
                  </motion.div>
                </div>

                {/* Plus sign by default, Number on hover */}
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
                  {/* Number by default, Plus sign on hover */}
                  <motion.span
                    className="text-6xl font-light text-gray-600 absolute right-0 top-0"
                    animate={{
                      opacity: hoveredIndex === index ? 0 : 1,
                      y: hoveredIndex === index ? 10 : 0,
                    }}
                    transition={{
                      duration: 0.3,
                      ease: "easeOut"
                    }}
                  >
                    {service.number}
                  </motion.span>

                  {/* Plus sign - shown on hover */}
                  <motion.span
                    className="text-6xl text-gray-600 relative"
                    animate={{
                      opacity: hoveredIndex === index ? 1 : 0,
                      rotate: hoveredIndex === index ? 0 : -45,
                      scale: hoveredIndex === index ? 1 : 0.8,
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
            </motion.div>
          ))}
        </div>

        {/* See Pricing Button */}
        {/* <button className="bg-white text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors duration-300 flex items-center gap-2">
          See pricing
          <span className="text-lg">+</span>
        </button> */}
      </div>
    </div>
  );
};

export default ServicesComponent;