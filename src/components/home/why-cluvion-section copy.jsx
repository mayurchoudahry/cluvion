"use client"
import { Button } from "@/components/ui/button";
import { H1, H2 } from '@/components/ui/typography';
import { TextEffect } from "@/components/ui/text-effect"
import Section from "../ui/section";
import {SectionHeading, SectionHeadingDark} from "@/components/ui/section-heading";


export default function WhyCluvionSection() {
  return (
    // <section className="min-h-screen relative flex items-center justify-center px-6 text-center overflow-hidden" style={{ backgroundColor: 'var(--background)' }}>
    <Section className="w-full max-w-full pt-0 mt-0 md:pt-0 md:mt-0 px-0 md:px-0">
       
        <SectionHeadingDark
        subtitle="(Why Cluvion?)"
        title="Built Different."
        alignment="center"
        fadeEffect={true}
        fadeDirection="bottom"
      />
      
      <div className="relative flex items-center justify-center text-center overflow-hidden bg-background py-8" >
        {/* Spotlight glow effect */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 60% 50% at center, 
            rgba(255, 255, 255, 0.1) 0%, 
            rgba(255, 255, 255, 0.08) 50%,
            transparent 100%)`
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
            {/* We're Cluvion. We blend to make brands stand out online. */}
            [Text HERE alsd askdjnask asldkjabsd lasdjhl asl;jd as;d;a]
          </TextEffect>
          {/* <Button className="mt-12" variant="white" text="Get in touch" /> */}
        </div>
      </div>
    </Section>



    // </section>
  );
}