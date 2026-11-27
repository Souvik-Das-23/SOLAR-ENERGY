import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Sparkles, Info } from 'lucide-react'
import { IMPACT_STATS } from '../data/solarData'

// Counter animation component for illustrative figures
function CounterItem({ stat, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const shouldReduceMotion = useReducedMotion()
  const [displayValue, setDisplayValue] = useState('0')

  useEffect(() => {
    if (!isInView) return

    // If reduced motion is preferred, immediately set target value
    if (shouldReduceMotion) {
      setDisplayValue(stat.metric)
      return
    }

    let target = 0
    let suffix = ''
    let decimals = 0

    if (stat.metric === '18.4M+') {
      target = 18.4
      suffix = 'M+'
      decimals = 1
    } else if (stat.metric === '88%') {
      target = 88
      suffix = '%'
      decimals = 0
    } else if (stat.metric === '32,500') {
      target = 32500
      decimals = 0
    }

    const duration = 2200
    const startTime = performance.now()

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      
      // Quartic ease out
      const ease = 1 - Math.pow(1 - progress, 4)
      const current = target * ease

      if (stat.metric === '32,500') {
        setDisplayValue(Math.floor(current).toLocaleString('en-US'))
      } else if (decimals > 0) {
        setDisplayValue(`${current.toFixed(decimals)}${suffix}`)
      } else {
        setDisplayValue(`${Math.floor(current)}${suffix}`)
      }

      if (progress < 1) {
        requestAnimationFrame(updateCounter)
      }
    }

    requestAnimationFrame(updateCounter)
  }, [isInView, stat.metric, shouldReduceMotion])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="relative p-8 lg:p-10 rounded-2xl bg-[#12151B]/80 border border-white/10 hover:border-amber-400/40 transition-colors duration-500 flex flex-col justify-between shadow-xl shadow-black/40 hover:shadow-2xl"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-mono tracking-widest uppercase text-amber-400">
            Metric 0{index + 1}
          </span>
          <span className="text-xs font-mono text-neutral-400">
            {stat.unit}
          </span>
        </div>

        {/* Counter Display */}
        <div className="text-4xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight font-sans my-4">
          {displayValue}
        </div>

        {/* Display Title required by prompt */}
        <h3 className="text-lg sm:text-xl font-medium text-white mb-2">
          {stat.title}
        </h3>

        {/* Caption */}
        <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
          {stat.caption}
        </p>
      </div>

      <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-neutral-400 font-mono">
        <span className="inline-flex items-center gap-1 text-amber-300/80">
          <Info className="w-3 h-3 text-amber-400" />
          Illustrative Sample Figure
        </span>
        <span className="text-neutral-500">Benchmark Model</span>
      </div>
    </motion.div>
  )
}

export default function ImpactStatistics() {
  return (
    <section id="impact" className="py-24 lg:py-36 relative bg-[#0A0B0D] border-t border-white/[0.06]">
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
                Measurable Transition
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white font-sans">
              Impact in numbers.
            </h2>
          </div>
          <div className="space-y-1">
            <p className="text-neutral-400 text-sm max-w-md font-light leading-relaxed">
              Tangible real-world results measured through deployed residential micro-grids, commercial arrays, and high-voltage storage banks.
            </p>
            <span className="text-[10px] font-mono tracking-widest uppercase text-amber-400/70 block">
              * Clearly marked illustrative sample metrics
            </span>
          </div>
        </motion.div>

        {/* Impact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {IMPACT_STATS.map((stat, index) => (
            <CounterItem key={stat.id} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
