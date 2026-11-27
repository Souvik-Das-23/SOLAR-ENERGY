import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Check, X, CheckCircle2 } from 'lucide-react'
import { FEATURED_PRODUCTS } from '../data/solarData'

export default function FeaturedProducts({ onAddToCart }) {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [addedId, setAddedId] = useState(null)
  const [lastAddedName, setLastAddedName] = useState('')

  const handleAdd = (e, product) => {
    e.stopPropagation()
    setAddedId(product.id)
    setLastAddedName(product.name)
    if (onAddToCart) onAddToCart(product)
    setTimeout(() => {
      setAddedId(null)
    }, 2400)
  }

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
    hidden: { opacity: 0, y: 30 },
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
    <section id="products" className="py-24 lg:py-32 relative bg-[#0C0E12] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header with Fade-Up Reveal */}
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
                Curated Hardware
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white font-sans">
              Designed for better energy.
            </h2>
          </div>
          <p className="text-neutral-400 text-sm max-w-md font-light leading-relaxed">
            Every component is vetted for thermal coefficient resilience, galvanic isolation safety, and clean architectural presence.
          </p>
        </motion.div>

        {/* 4 Realistic Sample Solar Products with Staggered Viewport Reveal */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {FEATURED_PRODUCTS.map((product) => {
            const isAdded = addedId === product.id

            return (
              <motion.div
                key={product.id}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="group flex flex-col justify-between bg-[#12151B] rounded-xl border border-white/10 hover:border-white/30 transition-colors duration-400 p-5 shadow-lg shadow-black/40 hover:shadow-2xl hover:shadow-black/70"
              >
                {/* Product Visual Container with Image Zoom on Hover */}
                <div className="relative w-full h-64 rounded-lg overflow-hidden bg-neutral-900 border border-white/5 mb-5 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700 ease-luxury"
                    loading="lazy"
                  />
                  
                  {/* Product Badge / Tag */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    <span className="px-2.5 py-1 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider text-amber-300 border border-amber-500/20">
                      {product.tag}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded bg-black/60 backdrop-blur-md text-[10px] font-mono text-neutral-300 border border-white/10">
                      {product.badge}
                    </span>
                  </div>

                  {/* Subtle scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                </div>

                {/* Product Details */}
                <div className="space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                      {product.category}
                    </div>
                    <h3 className="text-lg font-medium text-white group-hover:text-amber-200 transition-colors mt-1">
                      {product.name}
                    </h3>
                    
                    {/* Specifications */}
                    <p className="text-xs text-neutral-400 mt-2 line-clamp-2 leading-relaxed font-light">
                      {product.specs}
                    </p>
                  </div>

                  {/* Price in INR & Interactive Trigger */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                        Retail Price
                      </div>
                      <div className="text-xl font-light tracking-tight text-white font-sans">
                        {product.formattedPrice}
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedProduct(product)}
                      type="button"
                      className="inline-flex items-center text-xs font-medium text-neutral-300 hover:text-amber-300 transition-colors group/btn py-1"
                    >
                      <span>View Product</span>
                      <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </button>
                  </div>

                  {/* Animated Add-to-Cart Visual Feedback Button */}
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={(e) => handleAdd(e, product)}
                    type="button"
                    className={`w-full mt-3 py-2.5 px-4 rounded text-xs font-medium tracking-wide border transition-all duration-300 flex items-center justify-center space-x-2 ${
                      isAdded
                        ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300'
                        : 'bg-white/[0.04] hover:bg-amber-400 hover:text-black hover:border-transparent text-neutral-200 border-white/10'
                    }`}
                  >
                    <AnimatePresence mode="wait">
                      {isAdded ? (
                        <motion.div
                          key="added"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="flex items-center space-x-1.5"
                        >
                          <Check className="w-4 h-4 text-emerald-400" />
                          <span>Added to Specification Bag</span>
                        </motion.div>
                      ) : (
                        <motion.span
                          key="default"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          Add to Specification Bag
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* Floating Animated Add Feedback Notification Toast */}
      <AnimatePresence>
        {addedId && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 right-6 z-50 bg-[#141820] border border-amber-500/40 text-white px-5 py-3.5 rounded-lg shadow-2xl flex items-center space-x-3 pointer-events-none"
          >
            <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <div className="font-medium text-white">{lastAddedName}</div>
              <div className="text-neutral-400 text-[11px]">Updated in specification bag</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clean Product Specification Modal (Phase 01 / Phase 02 Interactive Preview) */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl bg-[#12151B] border border-white/15 rounded-2xl p-6 sm:p-8 z-10 shadow-2xl shadow-black overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-5 right-5 p-2 rounded-full text-neutral-400 hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div className="rounded-xl overflow-hidden border border-white/10 bg-neutral-900 h-64">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-amber-400">
                      {selectedProduct.category} • {selectedProduct.badge}
                    </span>
                    <h3 className="text-2xl font-light text-white mt-1">
                      {selectedProduct.name}
                    </h3>
                  </div>

                  <p className="text-xs text-neutral-300 leading-relaxed font-light">
                    {selectedProduct.specs}
                  </p>

                  <div className="p-3.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
                    <div className="text-[10px] font-mono text-neutral-400 uppercase">
                      Retail Price (Incl. GST)
                    </div>
                    <div className="text-2xl font-light text-white font-sans">
                      {selectedProduct.formattedPrice}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={(e) => {
                        handleAdd(e, selectedProduct)
                        setTimeout(() => setSelectedProduct(null), 800)
                      }}
                      className="flex-1 py-3 px-4 rounded bg-amber-400 text-black hover:bg-amber-300 text-xs font-semibold tracking-wide transition-colors"
                    >
                      {addedId === selectedProduct.id ? 'Added!' : 'Add to Specification Bag'}
                    </button>
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="py-3 px-4 rounded bg-white/5 hover:bg-white/10 text-neutral-200 text-xs font-medium transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
