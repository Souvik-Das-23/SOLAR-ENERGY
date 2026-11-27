import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, SunMedium } from 'lucide-react'

export default function Hero() {
  const containerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  })

  // Gentle, luxury parallax (disabled if reduced motion preferred)
  const imageParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, 48]
  )
  const textParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -24]
  )

  const lineRevealVariants = {
    hidden: { y: '110%', opacity: 0 },
    visible: (custom) => ({
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.9,
        delay: custom * 0.18,
        ease: [0.16, 1, 0.3, 1]
      }
    })
  }

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: custom * 0.15,
        ease: [0.16, 1, 0.3, 1]
      }
    })
  }

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 lg:pt-28 lg:pb-24 overflow-hidden"
    >
      {/* Ambient solar backlight radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[520px] pointer-events-none subtle-sun-glow blur-3xl opacity-70" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Editorial Copy Column (7 cols on lg) */}
          <motion.div
            style={{ y: textParallaxY }}
            className="lg:col-span-7 flex flex-col justify-center space-y-7 lg:space-y-8"
          >
            {/* Architectural Solar Badge */}
            <motion.div
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="inline-flex items-center space-x-2.5"
            >
              <span className="flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-mono tracking-widest uppercase bg-amber-500/10 text-amber-300 border border-amber-500/25">
                <SunMedium className="w-3.5 h-3.5 text-amber-400" />
                Pure Monocrystalline Engineering
              </span>
            </motion.div>

            {/* Line-by-Line Staggered Headline Reveal */}
            <div className="space-y-1">
              <div className="overflow-hidden pb-1">
                <motion.h1
                  custom={2}
                  initial="hidden"
                  animate="visible"
                  variants={lineRevealVariants}
                  className="text-4xl sm:text-6xl lg:text-[72px] font-normal tracking-tight text-white leading-[1.08] font-sans"
                >
                  Power Your Future.
                </motion.h1>
              </div>
              <div className="overflow-hidden pb-2">
                <motion.div
                  custom={3}
                  initial="hidden"
                  animate="visible"
                  variants={lineRevealVariants}
                  className="text-4xl sm:text-6xl lg:text-[72px] font-normal tracking-tight leading-[1.08]"
                >
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 font-display italic font-normal">
                    Naturally.
                  </span>
                </motion.div>
              </div>
            </div>

            {/* Supporting Text */}
            <motion.p
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="text-lg sm:text-xl text-neutral-300 font-light max-w-xl leading-relaxed"
            >
              Smarter solar solutions for a cleaner, brighter tomorrow.
            </motion.p>

            {/* Micro Highlights with subtle stagger */}
            <motion.div
              custom={5}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3 border-t border-white/10 max-w-lg text-xs"
            >
              <div className="space-y-1">
                <div className="text-white font-medium text-sm">22.8% Efficiency</div>
                <div className="text-neutral-400 text-[11px]">N-Type TOPCon Cell</div>
              </div>
              <div className="space-y-1">
                <div className="text-white font-medium text-sm">30-Year Lifespan</div>
                <div className="text-neutral-400 text-[11px]">Performance Guarantee</div>
              </div>
              <div className="space-y-1 col-span-2 sm:col-span-1">
                <div className="text-white font-medium text-sm">Zero Glare</div>
                <div className="text-neutral-400 text-[11px]">Anti-Reflective Glass</div>
              </div>
            </motion.div>

            {/* CTA Buttons with refined hover micro-interactions */}
            <motion.div
              custom={6}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="flex flex-wrap items-center gap-4 pt-3"
            >
              <motion.a
                href="#products"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="group relative inline-flex items-center justify-center px-8 py-4 text-sm font-medium tracking-wide text-neutral-950 bg-amber-400 hover:bg-amber-300 transition-colors duration-300 rounded-sm shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25"
              >
                <span>Explore Products</span>
                <ArrowRight className="ml-2.5 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                href="#solutions"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium tracking-wide text-neutral-200 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/15 hover:border-white/30 transition-all duration-300 rounded-sm"
              >
                <span>Discover Solar</span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Immersive Editorial Image Column with Parallax & Reveal */}
          <motion.div
            style={{ y: imageParallaxY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Ambient golden glow behind image frame */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-amber-500/15 via-transparent to-amber-400/10 rounded-2xl blur-2xl -z-10" />

            <div className="relative rounded-xl overflow-hidden border border-white/15 bg-neutral-900 group shadow-2xl shadow-black/80">
              <motion.img
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                src="https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1400&q=85"
                alt="Architectural modern residence with seamless all-black solar panel installation at warm sunset"
                className="w-full h-[460px] sm:h-[540px] lg:h-[580px] object-cover object-center group-hover:scale-104 transition-transform duration-1000 ease-luxury"
                loading="eager"
              />

              {/* Editorial Image Overlay Gradient for Warm Sunlight & Depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-amber-500/10 pointer-events-none" />

              {/* Floating Architectural Badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-6 left-6 right-6 p-4 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-between"
              >
                <div>
                  <div className="text-[10px] font-mono tracking-widest text-amber-400 uppercase">
                    Architectural Case
                  </div>
                  <div className="text-sm font-medium text-white">
                    The Monolith Pavilion • 16.4kW
                  </div>
                </div>
                <div className="flex items-center text-xs text-neutral-300 font-mono">
                  <span>99.2% Net-Zero</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center space-y-2 z-10"
      >
        <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
          Scroll to explore
        </span>
        <motion.a
          href="#categories"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="p-1 rounded-full text-neutral-400 hover:text-amber-400 transition-colors"
          aria-label="Scroll down"
        >
          <ArrowDown className="w-4 h-4" />
        </motion.a>
      </motion.div>
    </section>
  )
}
