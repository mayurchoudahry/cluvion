import { Button } from "@/components/ui/button";
import { H1, H2 } from '@/components/ui/typography';

export default function WhyCluvionSection() {
  return (
    <section className="min-h-screen relative flex items-center justify-center px-6 text-center" style={{ backgroundColor: 'var(--background)' }}>
      
      {/* Background oversized text */}
      <H1 
        className="absolute text-[10rem] md:text-[14rem] lg:text-[18rem] font-extrabold tracking-tight 
                   opacity-[0.05] leading-none pointer-events-none select-none"
        style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
      >
        CLUVION
      </H1>

      {/* Foreground content */}
      <div className="relative z-10 max-w-5xl">
        <H2 className="mb-8">
          We're Cluvion. We develop{" "}
          <span style={{ color: 'var(--primary)' }}>custom AI</span>
          <br />
          solutions for innovative companies.
        </H2>

        <Button variant="white" text="Get in touch" />
      </div>
    </section>
  );
}
