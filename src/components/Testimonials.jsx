import React, { useState } from 'react'
import { Star, ChevronLeft, ChevronRight, CheckCircle2, Quote } from 'lucide-react'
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
    <section className="py-16 sm:py-20 bg-[#F8F9F6] border-b border-[#E8EBE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-wider text-[#245B45] font-bold">
              Real Customer Feedback
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#252A27]">
              Trusted by Homeowners & Installers
            </h2>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={prevTestimonial}
              className="p-2 rounded-lg border border-[#E8EBE7] bg-[#FFFFFF] hover:bg-[#F0F2EF] text-[#252A27] transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextTestimonial}
              className="p-2 rounded-lg border border-[#E8EBE7] bg-[#FFFFFF] hover:bg-[#F0F2EF] text-[#252A27] transition-colors"
              aria-label="Next review"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Testimonial Card */}
        <div className="p-8 sm:p-12 rounded-2xl bg-[#FFFFFF] border border-[#E8EBE7] shadow-sm space-y-6 max-w-4xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center text-[#E8B94B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current text-[#E8B94B]" />
              ))}
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#245B45] bg-[#EBF2EE] px-2.5 py-0.5 rounded-full font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#245B45]" />
              Verified Solar Buyer
            </span>
          </div>

          <blockquote className="text-lg sm:text-xl text-[#252A27] font-normal leading-relaxed">
            "{current.quote}"
          </blockquote>

          <div className="pt-4 border-t border-[#E8EBE7] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="font-bold text-[#252A27] text-sm">
                {current.author}
              </div>
              <div className="text-xs text-[#737A74]">
                {current.location}
              </div>
            </div>
            <div className="text-xs font-mono text-[#245B45] font-semibold">
              {current.system}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
