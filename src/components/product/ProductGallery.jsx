import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ZoomIn, ShieldCheck, Sparkles } from 'lucide-react'

export default function ProductGallery({ images = [], productName = '', brand = '', discountPercent = 0 }) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 })

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - left) / width) * 100
    const y = ((e.clientY - top) / height) * 100
    setZoomPosition({ x, y })
  }

  const activeImage = images[selectedIndex] || images[0]

  return (
    <div className="space-y-4">
      {/* Main Large Visual Frame */}
      <div
        className="relative h-[380px] sm:h-[480px] lg:h-[520px] rounded-2xl overflow-hidden bg-[#ECE8DF] border border-[#DDD6C8] shadow-lg group cursor-crosshair flex items-center justify-center"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
        onMouseMove={handleMouseMove}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImage}
            src={activeImage}
            alt={`${productName} view ${selectedIndex + 1}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
              transform: isZoomed ? 'scale(1.8)' : 'scale(1)'
            }}
            className="w-full h-full object-cover object-center transition-transform duration-200 ease-out"
          />
        </AnimatePresence>

        {/* Badges Overlay */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10 pointer-events-none">
          {discountPercent > 0 && (
            <span className="px-3 py-1 rounded bg-[#E9B949] text-neutral-950 text-xs font-mono font-bold tracking-wider uppercase shadow">
              -{discountPercent}% OFF
            </span>
          )}
          <span className="px-3 py-1 rounded bg-[#153D32] text-[#F7F6F0] text-[11px] font-mono tracking-wider uppercase border border-[#E9B949]/30">
            {brand}
          </span>
        </div>

        {/* Zoom Hint Indicator */}
        <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-[11px] font-mono flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none">
          <ZoomIn className="w-3.5 h-3.5 text-[#E9B949]" />
          <span>Hover to Zoom</span>
        </div>
      </div>

      {/* Thumbnails Row */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
        {images.map((img, idx) => {
          const isSelected = selectedIndex === idx
          return (
            <button
              key={`thumb-${idx}`}
              onClick={() => setSelectedIndex(idx)}
              className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 shrink-0 transition-all duration-300 ${
                isSelected
                  ? 'border-[#153D32] ring-2 ring-[#E9B949] shadow-md scale-102'
                  : 'border-[#DDD6C8] hover:border-[#153D32]/50 opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                className="w-full h-full object-cover object-center"
              />
              {isSelected && (
                <div className="absolute inset-0 bg-[#153D32]/10 pointer-events-none" />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
