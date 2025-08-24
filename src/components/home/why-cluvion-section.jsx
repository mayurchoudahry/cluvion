"use client"
import { Button } from "@/components/ui/button";
import { H1, H2 } from '@/components/ui/typography';
import { TextEffect } from "@/components/ui/text-effect"



export default function WhyCluvionSection() {
  return (
    <section className="min-h-screen relative flex items-center justify-center px-6 text-center overflow-hidden" style={{ backgroundColor: 'var(--background)' }}>
      
      {/* Spotlight glow effect */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, 
            rgba(255, 255, 255, 0.1) 0%, 
            rgba(255, 255, 255, 0.05) 30%, 
            transparent 70%)`
        }}
      />

      
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <H1 
          className="text-[8rem] md:text-[12rem] lg:text-[16rem] xl:text-[20rem] font-extrabold tracking-tight 
                     opacity-[0.03] leading-none select-none whitespace-nowrap"
          style={{ 
            textShadow: `0 0 100px rgba(255, 255, 255, 0.1),
                         0 0 200px rgba(255, 255, 255, 0.05)`
          }}
        >
          CLUVION
        </H1>
      </div>

      {/* Foreground content */}
      <div className="relative z-10 max-w-5xl">
        
      <TextEffect
          preset="fade-in-blur"
          speedSegment={0.3}
          as="h1"
          className="text-balance font-medium text-6xl md:text-7xl xl:text-[5.25rem]">
          We're Cluvion. We blend
          to make brands stand out online.
        </TextEffect>
        
       <Button className="mt-12" variant="white" text="Get in touch" />  
      </div>
    </section>
  );
}