import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { SOLUTIONS } from '../data/solarData'

export default function SolarSolutions() {
  return (
    <section id="solutions" className="py-24 lg:py-36 relative bg-[#0C0E12] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header with Fade-Up */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400">
                Application Fields
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white font-sans">
              Solar Solutions.
            </h2>
          </div>
          <p className="text-neutral-400 text-sm max-w-md font-light leading-relaxed">
            Tailored hardware configurations calibrated specifically for private residential living and commercial scale operations.
          </p>
        </motion.div>

        {/* Two Premium Visual Sections */}
        <div className="space-y-24 lg:space-y-32">
          {SOLUTIONS.map((solution, index) => {
            const isReversed = index % 2 === 1
            return (
              <div
                key={solution.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
                  isReversed ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Large Photography Column with Image Mask & Zoom (7 cols) */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 group shadow-2xl shadow-black/70">
                    <img
                      src={solution.image}
                      alt={solution.title}
                      className="w-full h-[400px] sm:h-[500px] lg:h-[520px] object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-luxury"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                    <div className="absolute top-6 left-6">
                      <span className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono uppercase tracking-widest text-amber-300 border border-white/10">
                        {solution.subtitle}
                      </span>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="text-lg font-light text-white">
                        {solution.tagline}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Minimal Text Column (5 cols) */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-5 space-y-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="space-y-2">
                    <span className="text-xs font-mono tracking-widest uppercase text-amber-400">
                      Segment 0{index + 1}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
                      {solution.title}
                    </h3>
                  </div>

                  <p className="text-neutral-300 font-light leading-relaxed text-sm sm:text-base">
                    {solution.description}
                  </p>

                  {/* Key Features Minimalist List */}
                  <div className="space-y-3 pt-3">
                    {solution.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-neutral-300">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span className="font-light">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4">
                    <a
                      href="#products"
                      className="inline-flex items-center text-xs font-medium tracking-wider uppercase text-amber-300 hover:text-amber-200 group/link"
                    >
                      <span>Explore {solution.title} Specifications</span>
                      <ArrowRight className="ml-2 w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                    </a>
                  </div>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
