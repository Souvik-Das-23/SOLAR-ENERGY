import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { TESTIMONIALS } from '../data/solarData'

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  const current = TESTIMONIALS[currentIndex]

  return (
    <section id="testimonials" className="py-24 lg:py-36 relative bg-[#0C0E12] border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header with Fade-Up */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400">
                Client Experiences
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white font-sans">
              Trusted by creators.
            </h2>
          </div>
          <div className="flex items-center space-x-3">
            <motion.button
              whileTap={{ scale: 0.94 }}
              whileHover={{ scale: 1.05 }}
              onClick={prevTestimonial}
              type="button"
              aria-label="Previous testimonial"
              className="p-3 rounded-full border border-white/10 hover:border-white/30 text-neutral-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.94 }}
              whileHover={{ scale: 1.05 }}
              onClick={nextTestimonial}
              type="button"
              aria-label="Next testimonial"
              className="p-3 rounded-full border border-white/10 hover:border-white/30 text-neutral-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>

        {/* Editorial Testimonial Carousel Frame with Viewport Fade-Up */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl bg-gradient-to-b from-[#141820] to-[#0E1015] border border-white/10 p-8 sm:p-12 lg:p-16 shadow-2xl shadow-black/80"
        >
          <Quote className="w-12 h-12 text-amber-500/20 mb-8" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-light text-white leading-relaxed font-sans max-w-4xl">
                “{current.quote}”
              </blockquote>

              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-base sm:text-lg font-medium text-white">
                    {current.author}
                  </div>
                  <div className="text-xs sm:text-sm text-neutral-400 font-light">
                    {current.title} • {current.location}
                  </div>
                </div>

                <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-amber-300">
                  <span>System: {current.system}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator with Smooth Layout Animation */}
          <div className="flex items-center space-x-2 mt-10">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Jump to review ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-400 ease-luxury ${
                  currentIndex === idx ? 'w-8 bg-amber-400' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
