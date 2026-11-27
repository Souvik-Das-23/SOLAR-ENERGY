import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { CATEGORIES } from '../data/solarData'

export default function ProductCategories({ onSelectCategory }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  }

  return (
    <section id="categories" className="py-24 lg:py-32 relative border-t border-white/[0.06]">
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
                Core Catalog
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white font-sans">
              Energy, made simple.
            </h2>
          </div>
          <p className="text-neutral-400 text-sm max-w-md font-light leading-relaxed">
            Engineered hardware modules designed to integrate gracefully with contemporary architecture and deliver benchmark electrical yields.
          </p>
        </motion.div>

        {/* 4 Category Minimal Cards Grid with Staggered Viewport Reveal */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6"
        >
          {CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="group relative flex flex-col justify-between h-[440px] rounded-xl overflow-hidden bg-neutral-900/60 border border-white/10 hover:border-amber-400/50 transition-colors duration-500 cursor-pointer shadow-xl shadow-black/40 hover:shadow-2xl hover:shadow-amber-500/10"
              onClick={() => onSelectCategory && onSelectCategory(category)}
            >
              {/* Category Photography with Smooth Image Zoom on Hover & Mask */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700 ease-luxury brightness-[0.78] group-hover:brightness-[0.9]"
                  loading="lazy"
                />
                {/* Refined gradient scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent transition-opacity duration-300" />
                <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Card Top: Index Number */}
              <div className="relative z-10 p-6 flex justify-between items-start">
                <span className="text-xs font-mono tracking-widest text-neutral-400 group-hover:text-amber-400 transition-colors">
                  0{index + 1}
                </span>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/15 flex items-center justify-center text-neutral-300 group-hover:text-white group-hover:border-amber-400/60 group-hover:bg-amber-500/20 transition-all duration-300"
                >
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.div>
              </div>

              {/* Card Bottom: Typography & Info */}
              <div className="relative z-10 p-6 space-y-2.5">
                <span className="text-[10px] font-mono tracking-widest uppercase text-amber-400/90">
                  {category.subtitle}
                </span>
                <h3 className="text-2xl font-light tracking-tight text-white group-hover:text-amber-100 transition-colors">
                  {category.title}
                </h3>
                <p className="text-xs text-neutral-300 line-clamp-2 leading-relaxed opacity-85 group-hover:opacity-100 transition-opacity">
                  {category.description}
                </p>
                <div className="pt-2">
                  <span className="inline-flex items-center text-xs font-medium text-amber-300 group-hover:text-amber-200 tracking-wider uppercase">
                    Explore specifications &rarr;
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
