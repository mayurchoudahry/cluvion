// "use client"
// import { useEffect, useRef } from "react"
// import { motion } from "framer-motion"
// import { gsap } from "gsap"
// import { ArrowRight } from "lucide-react"
// import { H2, Paragraph } from '@/components/ui/typography'
// import { PrimaryButton } from '@/components/ui/button'
// import { Section } from '@/components/ui/section'

// export default function CtaBanner() {
//   const ctaBannerRef = useRef(null)

//   useEffect(() => {
//     // CTA Banner gradient animation
//     gsap.to(ctaBannerRef.current, {
//       backgroundPosition: "200% center",
//       duration: 8,
//       repeat: -1,
//       ease: "none"
//     })
//   }, [])

//   return (
//     <section 
//       ref={ctaBannerRef}
//       className="py-16 md:py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 text-white relative overflow-hidden"
//       style={{ backgroundSize: "200% 100%" }}
//     >
//       <div className="max-w-7xl mx-auto px-4 md:px-8 text-center relative z-10">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true }}
//         >
//           <H2 className="text-white mb-4">
//             Let's Build Your Digital Presence
//           </H2>
//           <Paragraph className="text-white/90 mb-8 max-w-2xl mx-auto">
//             Partner with Cluvion today and transform your business
//           </Paragraph>
//           <PrimaryButton className="bg-white text-blue-600 hover:bg-gray-100">
//             Book a Call
//             <ArrowRight className="ml-2 h-5 w-5" />
//           </PrimaryButton>
//         </motion.div>
//       </div>
//     </section>
//   )
// }
