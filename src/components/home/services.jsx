"use client"
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
      <div className="w-full max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-16">
          <span className="text-gray-400 text-sm font-light">/Services</span>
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
              {/* Background Image */}
              <AnimatePresence>
                {hoveredIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 0.2, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="absolute inset-0 z-0"
                    style={{
                      backgroundImage: `url(${service.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat'
                    }}
                  >
                    <div className="absolute inset-0 bg-black/50" />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative z-10 flex items-center justify-between py-4">
                <div className="flex items-center gap-6">
                  {/* Service Image - Hidden by default, shown on hover */}
                  <motion.div 
                    className="w-16 h-16 rounded-lg overflow-hidden"
                    animate={{
                      opacity: hoveredIndex === index ? 1 : 0,
                      x: hoveredIndex === index ? 0 : -20,
                      scale: hoveredIndex === index ? 1 : 0.8,
                    }}
                    transition={{
                      duration: 0.5,
                      ease: [0.25, 0.1, 0.25, 1]
                    }}
                  >
                    <img 
                      src={service.iconImage} 
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  
                  {/* Service Title */}
                  <motion.h2 
                    className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight"
                    animate={{
                      x: hoveredIndex === index ? 80 : 0,
                    }}
                    transition={{
                      duration: 0.5,
                      ease: [0.25, 0.1, 0.25, 1]
                    }}
                  >
                    {service.title}
                  </motion.h2>
                </div>
                
                {/* Plus sign by default, Number on hover */}
                <motion.div 
                  className="text-right relative"
                  animate={{
                    x: hoveredIndex === index ? -20 : 0,
                  }}
                  transition={{
                    duration: 0.5,
                    ease: [0.25, 0.1, 0.25, 1]
                  }}
                >
                  {/* Plus sign - shown by default */}
                  <motion.span 
                    className="text-4xl text-gray-600 absolute"
                    animate={{
                      opacity: hoveredIndex === index ? 0 : 1,
                      rotate: hoveredIndex === index ? 45 : 0,
                      scale: hoveredIndex === index ? 0.8 : 1,
                    }}
                    transition={{
                      duration: 0.3,
                      ease: "easeOut"
                    }}
                  >
                    +
                  </motion.span>
                  
                  {/* Number - shown on hover */}
                  <motion.span 
                    className="text-6xl font-light text-gray-600"
                    animate={{
                      opacity: hoveredIndex === index ? 1 : 0,
                      y: hoveredIndex === index ? 0 : 10,
                    }}
                    transition={{
                      duration: 0.3,
                      ease: "easeOut"
                    }}
                  >
                    {service.number}
                  </motion.span>
                </motion.div>
              </div>

              {/* Hover indicator line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{
                  scaleX: hoveredIndex === index ? 1 : 0,
                }}
                transition={{
                  duration: 0.4,
                  ease: "easeOut"
                }}
                className="absolute bottom-0 left-0 h-px bg-white origin-left w-full"
              />
            </motion.div>
          ))}
        </div>

        {/* See Pricing Button */}
        <button className="bg-white text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors duration-300 flex items-center gap-2">
          See pricing
          <span className="text-lg">+</span>
        </button>
      </div>
    </div>
  );
};

export default ServicesComponent;