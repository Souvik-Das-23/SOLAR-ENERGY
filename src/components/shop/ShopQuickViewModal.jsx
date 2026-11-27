import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, ShoppingBag, ShieldCheck, Zap, Truck, Star, Sparkles, AlertCircle } from 'lucide-react'

export default function ShopQuickViewModal({ product, onClose, onAddToCart }) {
  const [isAdded, setIsAdded] = useState(false)
  const [quantity, setQuantity] = useState(1)

  if (!product) return null

  const handleAdd = () => {
    setIsAdded(true)
    for (let i = 0; i < quantity; i++) {
      if (onAddToCart) onAddToCart(product)
    }
    setTimeout(() => {
      setIsAdded(false)
      onClose()
    }, 1200)
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl bg-[#141815] border border-[#242E28] rounded-2xl p-6 sm:p-8 z-10 shadow-2xl shadow-black overflow-hidden my-auto text-white"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full text-neutral-400 hover:text-white bg-white/5 hover:bg-white/10 transition-colors z-20"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Visual Column */}
            <div className="relative rounded-xl overflow-hidden bg-neutral-900 border border-white/10 h-72 sm:h-96">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                {product.discountPercent > 0 && (
                  <span className="px-3 py-1 rounded bg-amber-500 text-black text-xs font-mono font-bold uppercase tracking-wider">
                    -{product.discountPercent}% OFF
                  </span>
                )}
                <span className="px-3 py-1 rounded bg-forest-brand text-ivory text-xs font-mono tracking-wider uppercase border border-gold-solar/30">
                  {product.brand}
                </span>
              </div>
            </div>

            {/* Information Column */}
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-gold-solar uppercase tracking-widest">
                  <span>{product.category}</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    {product.availability}
                  </span>
                </div>
                <h2 className="text-2xl font-light text-white mt-1 leading-snug">
                  {product.name}
                </h2>
              </div>

              {/* Rating & Brand */}
              <div className="flex items-center space-x-3 text-xs border-y border-white/10 py-2.5">
                <div className="flex items-center text-amber-400 space-x-1">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="font-mono font-medium">{product.rating}</span>
                </div>
                <span className="text-neutral-500">•</span>
                <span className="text-neutral-400">{product.reviewsCount} customer reviews</span>
                <span className="text-neutral-500">•</span>
                <span className="text-neutral-300 font-mono">{product.wattage}</span>
              </div>

              {/* Description */}
              <p className="text-xs text-neutral-300 font-light leading-relaxed">
                {product.description}
              </p>

              {/* Specs pill */}
              <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1.5 text-xs">
                <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
                  Technical Specifications
                </div>
                <div className="text-neutral-200 font-mono text-[11px] leading-relaxed">
                  {product.specs}
                </div>
              </div>

              {/* Price Row */}
              <div className="flex items-baseline space-x-3 pt-1">
                <span className="text-3xl font-light text-white font-sans">
                  ₹{product.priceINR.toLocaleString('en-IN')}
                </span>
                {product.originalPriceINR && (
                  <span className="text-sm font-mono text-neutral-500 line-through">
                    ₹{product.originalPriceINR.toLocaleString('en-IN')}
                  </span>
                )}
                <span className="text-[10px] font-mono text-neutral-400">
                  Incl. All Taxes
                </span>
              </div>

              {/* Warranty & Delivery */}
              <div className="flex items-center gap-4 text-xs text-neutral-400 pt-1">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-forest-500" />
                  <span>{product.warranty}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-gold-solar" />
                  <span>Free Dispatch across India</span>
                </div>
              </div>

              {/* Quantity & CTA */}
              <div className="flex items-center gap-3 pt-3">
                <div className="flex items-center border border-white/15 rounded-lg bg-white/5">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-neutral-300 hover:text-white transition-colors"
                  >
                    -
                  </button>
                  <span className="px-2 font-mono text-xs">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-neutral-300 hover:text-white transition-colors"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAdd}
                  type="button"
                  className={`flex-1 py-3 px-5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-300 flex items-center justify-center space-x-2 ${
                    isAdded
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gold-solar hover:bg-gold-400 text-neutral-950 shadow-lg shadow-gold-solar/20'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Specification Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Specification Bag</span>
                    </>
                  )}
                </button>
              </div>

              {/* Demo Notice */}
              <div className="flex items-center gap-2 text-[10px] text-neutral-400 pt-1">
                <AlertCircle className="w-3 h-3 text-gold-solar" />
                <span>Frontend demonstration preview. Orders can be quoted in Phase 02/03 mode.</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
