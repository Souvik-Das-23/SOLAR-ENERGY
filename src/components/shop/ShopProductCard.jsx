import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, ShoppingBag, Check, Star, ShieldCheck, Zap, ArrowRight } from 'lucide-react'

export default function ShopProductCard({
  product,
  viewMode = 'grid',
  onQuickView,
  onAddToCart,
  onViewDetails
}) {
  const [isAdded, setIsAdded] = useState(false)

  const handleAdd = (e) => {
    e.stopPropagation()
    setIsAdded(true)
    if (onAddToCart) onAddToCart(product)
    setTimeout(() => setIsAdded(false), 2200)
  }

  const handleCardClick = () => {
    if (onViewDetails) {
      onViewDetails(product.id)
    }
  }

  // List View Layout
  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="group relative flex flex-col sm:flex-row gap-6 p-5 rounded-2xl bg-[#141815] border border-[#242E28] hover:border-gold-solar/40 transition-all duration-300 shadow-lg shadow-black/40 hover:shadow-2xl cursor-pointer"
        onClick={handleCardClick}
      >
        {/* Product Image Frame */}
        <div className="relative w-full sm:w-56 h-52 sm:h-auto rounded-xl overflow-hidden bg-neutral-900 border border-white/5 shrink-0 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700 ease-luxury"
            loading="lazy"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.discountPercent > 0 && (
              <span className="px-2.5 py-0.5 rounded bg-amber-500 text-black text-[10px] font-mono font-bold uppercase tracking-wider">
                -{product.discountPercent}% OFF
              </span>
            )}
            {product.isBestSeller && (
              <span className="px-2.5 py-0.5 rounded bg-forest-brand text-ivory text-[10px] font-mono tracking-wider uppercase border border-gold-solar/30">
                Best Seller
              </span>
            )}
          </div>

          <div className="absolute bottom-3 left-3">
            <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono text-neutral-300 border border-white/10">
              Demo Spec
            </span>
          </div>
        </div>

        {/* Content Column */}
        <div className="flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-widest text-gold-solar font-medium">
                {product.brand} • {product.category}
              </span>
              <div className="flex items-center space-x-1 text-xs text-amber-300">
                <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
                <span className="font-mono">{product.rating}</span>
                <span className="text-neutral-500 font-mono text-[11px]">({product.reviewsCount})</span>
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-medium text-white group-hover:text-amber-200 transition-colors">
              {product.name}
            </h3>

            <p className="text-xs text-neutral-400 font-light leading-relaxed line-clamp-2">
              {product.specs}
            </p>

            <div className="flex items-center space-x-2 text-[11px] text-neutral-400 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-forest-500" />
              <span>{product.warranty}</span>
            </div>
          </div>

          {/* Price & Action Row */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-baseline space-x-2.5">
                <span className="text-2xl font-light text-white font-sans">
                  ₹{product.priceINR.toLocaleString('en-IN')}
                </span>
                {product.originalPriceINR && (
                  <span className="text-sm font-mono text-neutral-500 line-through">
                    ₹{product.originalPriceINR.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-mono text-neutral-400 block mt-0.5">
                Demo price incl. GST • In Stock
              </span>
            </div>

            <div className="flex items-center space-x-2.5" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => onQuickView(product)}
                type="button"
                className="px-4 py-2.5 rounded-lg border border-white/10 hover:border-white/25 bg-white/5 hover:bg-white/10 text-neutral-200 text-xs font-medium flex items-center space-x-1.5 transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Quick View</span>
              </button>

              <button
                onClick={handleAdd}
                type="button"
                className={`px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-300 flex items-center space-x-2 ${
                  isAdded
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                    : 'bg-gold-solar hover:bg-gold-400 text-neutral-950 shadow-lg shadow-gold-solar/10 hover:shadow-gold-solar/25'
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
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  // Grid View Layout (Default)
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      onClick={handleCardClick}
      className="group relative flex flex-col justify-between rounded-2xl bg-[#141815] border border-[#242E28] hover:border-gold-solar/40 transition-all duration-300 p-5 shadow-lg shadow-black/40 hover:shadow-2xl hover:-translate-y-1.5 cursor-pointer"
    >
      {/* Product Image Frame */}
      <div className="relative w-full h-64 rounded-xl overflow-hidden bg-neutral-900 border border-white/5 mb-5 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700 ease-luxury"
          loading="lazy"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.discountPercent > 0 && (
            <span className="px-2.5 py-0.5 rounded bg-amber-500 text-black text-[10px] font-mono font-bold uppercase tracking-wider shadow">
              -{product.discountPercent}% OFF
            </span>
          )}
          {product.isBestSeller && (
            <span className="px-2.5 py-0.5 rounded bg-forest-brand text-ivory text-[10px] font-mono tracking-wider uppercase border border-gold-solar/30">
              Best Seller
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3 z-10">
          <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-[10px] font-mono text-neutral-300 border border-white/10">
            {product.availability}
          </span>
        </div>

        {/* Quick View & Details Floating Button on Hover */}
        <div
          className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => onQuickView(product)}
            type="button"
            className="px-3.5 py-2 rounded-full bg-white/90 hover:bg-white text-neutral-900 text-xs font-semibold flex items-center space-x-1.5 shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
          {onViewDetails && (
            <button
              onClick={() => onViewDetails(product.id)}
              type="button"
              className="px-3.5 py-2 rounded-full bg-gold-solar hover:bg-gold-400 text-neutral-950 text-xs font-semibold flex items-center space-x-1 shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"
            >
              <span>Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="space-y-3 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] font-mono text-gold-solar uppercase tracking-wider">
            <span>{product.brand}</span>
            <span className="text-neutral-400 font-sans text-xs">{product.wattage}</span>
          </div>

          <h3 className="text-base font-medium text-white group-hover:text-amber-200 transition-colors mt-1 line-clamp-1">
            {product.name}
          </h3>

          <p className="text-xs text-neutral-400 mt-1.5 line-clamp-2 font-light leading-relaxed">
            {product.specs}
          </p>
        </div>

        {/* Price Row */}
        <div className="pt-3 border-t border-white/10">
          <div className="flex items-baseline space-x-2">
            <span className="text-xl font-light text-white font-sans">
              ₹{product.priceINR.toLocaleString('en-IN')}
            </span>
            {product.originalPriceINR && (
              <span className="text-xs font-mono text-neutral-500 line-through">
                ₹{product.originalPriceINR.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleAdd}
            type="button"
            className={`w-full mt-3 py-2.5 px-4 rounded-lg text-xs font-semibold tracking-wide transition-all duration-300 flex items-center justify-center space-x-2 ${
              isAdded
                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                : 'bg-gold-solar hover:bg-gold-400 text-neutral-950 shadow-lg shadow-gold-solar/10 hover:shadow-gold-solar/25'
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
                <span>Add to Cart</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
