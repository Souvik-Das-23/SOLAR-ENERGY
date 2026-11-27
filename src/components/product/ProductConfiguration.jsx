import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Star,
  Heart,
  ShoppingBag,
  Zap,
  Check,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  Info
} from 'lucide-react'

export default function ProductConfiguration({
  product,
  onAddToCart,
  onBuyNow
}) {
  const [selectedWattage, setSelectedWattage] = useState(
    product.wattageOptions?.[0] || product.wattage || '545W'
  )
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants?.[0] || 'Standard Edition'
  )
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    setIsAdded(true)
    for (let i = 0; i < quantity; i++) {
      if (onAddToCart) {
        onAddToCart({
          ...product,
          configuredWattage: selectedWattage,
          configuredVariant: selectedVariant
        })
      }
    }
    setTimeout(() => setIsAdded(false), 2200)
  }

  const handleBuyNow = () => {
    if (onBuyNow) {
      onBuyNow({
        ...product,
        configuredWattage: selectedWattage,
        configuredVariant: selectedVariant,
        configuredQuantity: quantity
      })
    }
  }

  return (
    <div className="space-y-6 text-[#252A27]">
      {/* Brand & Category Breadcrumb Line */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono uppercase tracking-widest text-[#245B45] font-semibold bg-[#245B45]/10 px-3 py-1 rounded-full">
          {product.brand} • {product.category}
        </span>
        <span className="flex items-center gap-1.5 text-xs font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          {product.availability || 'In Stock'}
        </span>
      </div>

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl font-light tracking-tight text-[#245B45] font-sans leading-tight">
        {product.name}
      </h1>

      {/* Ratings & Reviews Link */}
      <div className="flex items-center space-x-3 text-xs pb-3 border-b border-[#E8EBE7]">
        <div className="flex items-center text-[#E8B94B] space-x-1">
          <Star className="w-4 h-4 fill-current text-[#E8B94B]" />
          <span className="font-mono font-semibold text-[#245B45]">{product.rating}</span>
        </div>
        <span className="text-[#737A74]">•</span>
        <a href="#reviews-section" className="text-[#245B45] hover:underline font-medium">
          {product.reviewsCount} Customer Reviews
        </a>
        <span className="text-[#737A74]">•</span>
        <span className="font-mono text-[#737A74]">{product.specs?.split('|')?.[0]?.trim()}</span>
      </div>

      {/* Pricing Row */}
      <div className="space-y-1">
        <div className="flex items-baseline space-x-3">
          <span className="text-3xl sm:text-4xl font-light text-[#245B45] font-sans">
            ₹{product.priceINR.toLocaleString('en-IN')}
          </span>
          {product.originalPriceINR && (
            <span className="text-base font-mono text-[#737A74] line-through">
              ₹{product.originalPriceINR.toLocaleString('en-IN')}
            </span>
          )}
          {product.discountPercent > 0 && (
            <span className="px-2 py-0.5 rounded bg-[#E8B94B]/20 text-[#B8871E] font-mono text-xs font-bold">
              Save {product.discountPercent}%
            </span>
          )}
        </div>
        <p className="text-[11px] font-mono text-[#737A74]">
          * Inclusive of 13.8% GST & Nationwide Transit Insurance (Demo content)
        </p>
      </div>

      {/* Short Description */}
      <p className="text-sm text-[#404D44] font-light leading-relaxed">
        {product.description}
      </p>

      {/* Configuration 1: Wattage / Capacity Selector */}
      {product.wattageOptions && product.wattageOptions.length > 0 && (
        <div className="space-y-2 pt-2">
          <div className="flex justify-between items-center text-xs">
            <span className="font-mono uppercase tracking-wider text-[#245B45] font-semibold">
              Select Rated Capacity
            </span>
            <span className="font-mono text-[#737A74]">{selectedWattage}</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {product.wattageOptions.map((wattage) => {
              const isSelected = selectedWattage === wattage
              return (
                <button
                  key={wattage}
                  type="button"
                  onClick={() => setSelectedWattage(wattage)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-mono transition-all duration-200 border ${
                    isSelected
                      ? 'bg-[#245B45] text-white border-[#245B45] shadow-sm font-semibold'
                      : 'bg-white hover:bg-[#F2EEE4] text-[#252A27] border-[#E8EBE7]'
                  }`}
                >
                  {wattage}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Configuration 2: Variant Selector */}
      {product.variants && product.variants.length > 0 && (
        <div className="space-y-2 pt-1">
          <div className="flex justify-between items-center text-xs">
            <span className="font-mono uppercase tracking-wider text-[#245B45] font-semibold">
              Architectural Finish
            </span>
            <span className="font-mono text-[#737A74]">{selectedVariant}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((variant) => {
              const isSelected = selectedVariant === variant
              return (
                <button
                  key={variant}
                  type="button"
                  onClick={() => setSelectedVariant(variant)}
                  className={`py-2 px-3.5 rounded-xl text-xs transition-all duration-200 border ${
                    isSelected
                      ? 'bg-[#245B45] text-white border-[#245B45] shadow-sm font-medium'
                      : 'bg-white hover:bg-[#F2EEE4] text-[#252A27] border-[#E8EBE7]'
                  }`}
                >
                  {variant}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Quantity & Wishlist Row */}
      <div className="pt-2 flex items-center gap-3">
        {/* Quantity Controls */}
        <div className="flex items-center border border-[#E8EBE7] rounded-xl bg-white shadow-sm">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-3.5 py-3 text-[#252A27] hover:bg-[#F2EEE4] transition-colors rounded-l-xl text-sm font-medium"
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="px-3 font-mono text-sm font-semibold text-[#245B45] min-w-[2rem] text-center">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="px-3.5 py-3 text-[#252A27] hover:bg-[#F2EEE4] transition-colors rounded-r-xl text-sm font-medium"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          type="button"
          aria-label="Save to Wishlist"
          className={`p-3 rounded-xl border transition-all duration-200 flex items-center justify-center ${
            isWishlisted
              ? 'bg-rose-50 border-rose-300 text-rose-600 shadow-sm'
              : 'bg-white hover:bg-[#F2EEE4] border-[#E8EBE7] text-[#737A74]'
          }`}
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current text-rose-500' : ''}`} />
        </button>
      </div>

      {/* Action Buttons: Add to Cart & Buy Now */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          type="button"
          className={`py-3.5 px-6 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 flex items-center justify-center space-x-2 border ${
            isAdded
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg'
              : 'bg-[#245B45] hover:bg-[#1e4d3a] text-white border-[#245B45] shadow-lg shadow-[#245B45]/15'
          }`}
        >
          {isAdded ? (
            <>
              <Check className="w-4 h-4 text-white" />
              <span>Added to Bag!</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4 text-[#E8B94B]" />
              <span>Add to Specification Bag</span>
            </>
          )}
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleBuyNow}
          type="button"
          className="py-3.5 px-6 rounded-xl text-xs font-semibold tracking-wide bg-[#E8B94B] hover:bg-[#DEAC3D] text-neutral-950 shadow-lg shadow-[#E8B94B]/20 flex items-center justify-center space-x-2 transition-all"
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>Buy Now (Demo)</span>
        </motion.button>
      </div>

      {/* Assurance Trust Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-[#E8EBE7] text-xs text-[#404D44]">
        <div className="flex items-center space-x-2">
          <Truck className="w-4 h-4 text-[#E8B94B] shrink-0" />
          <span>Free Pan-India Transit</span>
        </div>
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-[#245B45] shrink-0" />
          <span>30-Year Performance</span>
        </div>
        <div className="flex items-center space-x-2 col-span-2 sm:col-span-1">
          <Sparkles className="w-4 h-4 text-[#E8B94B] shrink-0" />
          <span>ALMM & BIS Approved</span>
        </div>
      </div>
    </div>
  )
}
