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
          className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl bg-[#FFFFFF] border border-[#E8EBE7] rounded-2xl p-6 sm:p-8 z-10 shadow-2xl overflow-hidden my-auto text-[#252A27]"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full text-[#737A74] hover:text-[#252A27] bg-[#F8F9F6] hover:bg-[#E8EBE7] transition-colors z-20"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Visual Column */}
            <div className="relative rounded-xl overflow-hidden bg-[#F8F9F6] border border-[#E8EBE7] h-72 sm:h-96 flex items-center justify-center p-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain object-center"
              />
              <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                {product.discountPercent > 0 && (
                  <span className="px-2.5 py-1 rounded bg-[#E8B94B] text-neutral-950 text-xs font-mono font-bold uppercase tracking-wider shadow-sm">
                    -{product.discountPercent}% OFF
                  </span>
                )}
                <span className="px-2.5 py-1 rounded bg-[#245B45] text-white text-xs font-mono tracking-wider uppercase font-semibold">
                  {product.brand}
                </span>
              </div>
            </div>

            {/* Information Column */}
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#245B45] font-semibold uppercase tracking-widest">
                  <span>{product.category}</span>
                  <span className="text-[#245B45] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#245B45] animate-pulse" />
                    {product.availability}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#252A27] font-sans mt-1">
                  {product.name}
                </h3>
              </div>

              {/* Price & Rating */}
              <div className="flex items-baseline justify-between pt-1 border-b border-[#E8EBE7] pb-4">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl sm:text-3xl font-bold text-[#252A27]">
                    ₹{product.priceINR.toLocaleString('en-IN')}
                  </span>
                  {product.originalPriceINR > product.priceINR && (
                    <span className="text-sm line-through text-[#737A74] font-mono">
                      ₹{product.originalPriceINR.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>

                <div className="flex items-center space-x-1 text-xs">
                  <Star className="w-4 h-4 fill-[#E8B94B] text-[#E8B94B]" />
                  <span className="font-bold text-[#252A27]">{product.rating}</span>
                  <span className="text-[#737A74]">({product.reviewCount})</span>
                </div>
              </div>

              {/* Specs pill preview */}
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="bg-[#F8F9F6] border border-[#E8EBE7] p-2.5 rounded-lg">
                  <span className="text-[#737A74] block text-[10px] uppercase">Rated Power</span>
                  <span className="text-[#252A27] font-semibold">{product.wattage}</span>
                </div>
                <div className="bg-[#F8F9F6] border border-[#E8EBE7] p-2.5 rounded-lg">
                  <span className="text-[#737A74] block text-[10px] uppercase">Efficiency / Spec</span>
                  <span className="text-[#252A27] font-semibold">{product.efficiency || product.voltage || 'Standard Tier'}</span>
                </div>
              </div>

              {/* Description preview */}
              <p className="text-xs text-[#737A74] line-clamp-3 leading-relaxed">
                {product.description || 'Premium Tier-1 architectural solar hardware engineered for high temperature resistance, maximum solar yield, and Indian climate conditions.'}
              </p>

              {/* Trust Indicators */}
              <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] text-[#737A74]">
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#245B45]" />
                  <span>25-Yr Performance Warranty</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Truck className="w-4 h-4 text-[#245B45]" />
                  <span>Secure Insured Freight</span>
                </div>
              </div>

              {/* Actions & Quantity */}
              <div className="pt-4 flex items-center gap-3">
                <div className="flex items-center border border-[#E8EBE7] rounded-lg bg-[#F8F9F6] text-xs font-mono">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-2 text-[#737A74] hover:text-[#252A27]"
                  >
                    -
                  </button>
                  <span className="px-2 font-semibold text-[#252A27]">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-2 text-[#737A74] hover:text-[#252A27]"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAdd}
                  disabled={isAdded}
                  className={`flex-1 py-3 px-4 rounded-lg font-semibold text-xs tracking-wide uppercase flex items-center justify-center space-x-2 transition-all ${
                    isAdded
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#245B45] hover:bg-[#1e4d3a] text-white shadow-sm'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Bag</span>
                    </>
                  )}
                </button>
              </div>

              <div className="text-[10px] font-mono text-[#737A74] text-center">
                * Eligible for PM Surya Ghar subsidy DISCOM net metering.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
