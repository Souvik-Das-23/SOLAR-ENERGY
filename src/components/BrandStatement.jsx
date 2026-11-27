import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

export default function BrandStatement() {
  const containerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-25, 25]
  )

  return (
    <section
      ref={containerRef}
      id="statement"
      className="py-28 lg:py-40 relative overflow-hidden bg-[#0A0B0D]"
    >
      {/* Editorial Landscape Composition */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Subtle Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-2 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400">
            Design Philosophy
          </span>
        </motion.div>

        {/* Large Editorial Headline with Staggered Viewport Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 lg:mb-20"
        >
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[88px] font-light tracking-tight text-white leading-[1.04] uppercase font-sans">
            THE SUN IS OUR<br />
            <span className="font-display italic lowercase text-amber-200/90 font-normal">
              greatest
            </span>{' '}
            RESOURCE.
          </h2>
        </motion.div>

        {/* Editorial Split: Beautiful Solar Landscape Image + Supporting Text */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          
          {/* Panoramic Landscape Image Frame with Reveal Mask & Subtle Parallax */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 relative rounded-2xl overflow-hidden border border-white/10 group shadow-2xl shadow-black/80"
          >
            <motion.div style={{ y: imageY }} className="h-full w-full">
              <img
                src="https://images.pexels.com/photos/12530460/pexels-photo-12530460.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Solar panels installed on terrace rooftop generating clean energy under warm sunlight"
                className="w-full h-[360px] sm:h-[480px] lg:h-[540px] object-cover object-center group-hover:scale-104 transition-transform duration-1000 ease-luxury"
                loading="lazy"
              />
            </motion.div>

            {/* Atmospheric gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-amber-500/10 mix-blend-color-dodge pointer-events-none" />

            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-neutral-300">
              <span className="font-mono text-[11px] tracking-widest text-amber-300 uppercase">
                Raw Irradiance Harvest
              </span>
              <span className="font-mono text-[11px] text-neutral-400">
                Lat 12.9716° N • 1,740 kWh/m² Annual Yield
              </span>
            </div>
          </motion.div>

          {/* Short Supporting Text Column with Fade-Up */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-6 lg:pb-6"
          >
            <p className="text-xl sm:text-2xl text-neutral-200 font-light leading-relaxed">
              Every hour, the earth receives more energy from sunlight than humanity consumes in an entire year.
            </p>
            <p className="text-sm text-neutral-400 leading-relaxed font-light">
              We engineer uncompromising architectural solar hardware to harvest this infinite stream with dignity, minimal physical footprint, and unyielding longevity.
            </p>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 block">
                  Solar Influx
                </span>
                <span className="text-xl text-white font-mono">173,000 TW</span>
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 block">
                  Emissions Factor
                </span>
                <span className="text-xl text-amber-400 font-mono">0.00 g/kWh</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
