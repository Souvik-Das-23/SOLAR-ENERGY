import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Sun, CheckCircle2, Zap, Truck, Star } from 'lucide-react'

export default function Hero({ onNavigateShop }) {
  return (
    <section id="home" className="relative bg-[#F8F9F6] border-b border-[#E8EBE7] py-12 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Retail Headline, Value Propositions & CTA (7 cols) */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            
            {/* Government Subsidy / ALMM Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#D4E3DA] text-xs font-semibold text-[#245B45] shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#E8B94B]" />
              <span>PM Surya Ghar Eligible • Up to ₹78,000 Direct Subsidy</span>
            </div>

            {/* Main Required Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#252A27] font-sans leading-[1.12]">
                Power Your Home <br className="hidden sm:inline" />
                <span className="text-[#245B45]">with Solar.</span>
              </h1>
              
              {/* Required Subtitle */}
              <p className="text-base sm:text-lg lg:text-xl text-[#737A74] font-normal max-w-xl leading-relaxed">
                Explore reliable solar panels, inverters and complete energy solutions.
              </p>
            </div>

            {/* Quick Benefits Bullet Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs text-[#252A27]">
              <div className="flex items-center space-x-2 bg-[#FFFFFF] p-2.5 rounded-lg border border-[#E8EBE7]">
                <CheckCircle2 className="w-4 h-4 text-[#245B45] shrink-0" />
                <span className="font-medium">ALMM Listed Brands</span>
              </div>
              <div className="flex items-center space-x-2 bg-[#FFFFFF] p-2.5 rounded-lg border border-[#E8EBE7]">
                <ShieldCheck className="w-4 h-4 text-[#245B45] shrink-0" />
                <span className="font-medium">25-30 Year Warranty</span>
              </div>
              <div className="flex items-center space-x-2 bg-[#FFFFFF] p-2.5 rounded-lg border border-[#E8EBE7] col-span-2 sm:col-span-1">
                <Truck className="w-4 h-4 text-[#245B45] shrink-0" />
                <span className="font-medium">Free Pan-India Delivery</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onNavigateShop}
                className="px-8 py-4 rounded-xl bg-[#245B45] hover:bg-[#1D4A38] text-[#FFFFFF] text-sm font-semibold tracking-wide shadow-md shadow-[#245B45]/20 flex items-center justify-center space-x-2 transition-all"
              >
                <span>Shop Solar Products</span>
                <ArrowRight className="w-4 h-4 text-[#E8B94B]" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('categories')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
                className="px-6 py-4 rounded-xl bg-[#FFFFFF] hover:bg-[#F0F2EF] text-[#252A27] border border-[#E8EBE7] text-sm font-semibold transition-all"
              >
                Browse Categories
              </button>
            </div>

            {/* Micro Rating Indicator */}
            <div className="flex items-center space-x-3 text-xs text-[#737A74] pt-2">
              <div className="flex items-center text-[#E8B94B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current text-[#E8B94B]" />
                ))}
              </div>
              <span className="font-medium text-[#252A27]">4.9 / 5</span>
              <span>•</span>
              <span>Over 2,400+ Rooftops Powered Across India</span>
            </div>
          </div>

          {/* Right Column: Real Rooftop Solar Installation Photography (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#E8EBE7] bg-[#FFFFFF] shadow-lg">
              <img
                src="https://images.pexels.com/photos/9875414/pexels-photo-9875414.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Modern residential terrace rooftop with solar panels installed in bright daylight"
                className="w-full h-[380px] sm:h-[460px] object-cover object-center"
                loading="eager"
              />

              {/* Floating Verified Installation Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#FFFFFF]/95 backdrop-blur-md p-4 rounded-xl border border-[#E8EBE7] shadow-md flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#245B45] font-bold block">
                    Verified Indian Rooftop Project
                  </span>
                  <div className="text-xs font-semibold text-[#252A27]">
                    6.5kW Tata Power Solar Array • Bengaluru
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-[#737A74] block">Est. Bill Cut</span>
                  <span className="text-sm font-bold text-[#245B45]">92% Monthly</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
