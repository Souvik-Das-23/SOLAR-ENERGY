import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Check, Eye, ShoppingBag, Star, Zap } from 'lucide-react'
import { SHOP_PRODUCTS } from '../data/shopData'
import { useCart } from '../context/CartContext'

export default function FeaturedProducts({ onViewDetails, onQuickView }) {
  const { addToCart } = useCart()
  const [addedId, setAddedId] = useState(null)

  // Top 4 best-selling solar products for the homepage
  const featured = SHOP_PRODUCTS.slice(0, 4)

  const handleAdd = (e, product) => {
    e.stopPropagation()
    setAddedId(product.id)
    addToCart(product, 1)
    setTimeout(() => setAddedId(null), 2000)
  }

  return (
    <section id="products" className="py-16 sm:py-20 bg-[#F8F9F6] border-b border-[#E8EBE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-wider text-[#245B45] font-bold">
              Best-Selling Hardware
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#252A27]">
              Popular Solar Equipment
            </h2>
          </div>
          <button
            onClick={() => {
              window.location.hash = 'shop'
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="text-xs font-semibold text-[#245B45] hover:text-[#1D4A38] uppercase tracking-wider flex items-center space-x-1"
          >
            <span>View All Equipment</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Clean 4-Column Desktop Product Grid, 2-Column Tablet, 1-Column Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => {
            const isAdded = addedId === product.id

            return (
              <div
                key={product.id}
                onClick={() => onViewDetails && onViewDetails(product.id)}
                className="group cursor-pointer rounded-xl bg-[#FFFFFF] border border-[#E8EBE7] hover:border-[#D4E3DA] p-4 flex flex-col justify-between transition-all duration-300 hover:shadow-card-hover"
              >
                {/* Product Image Canvas */}
                <div className="relative w-full h-56 rounded-lg overflow-hidden bg-[#F8F9F6] border border-[#E8EBE7] mb-4 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-500"
                    loading="lazy"
                  />

                  {/* Badges */}
                  <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
                    {product.discountPercent > 0 && (
                      <span className="px-2 py-0.5 rounded bg-[#E8B94B] text-[#252A27] text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                        -{product.discountPercent}% OFF
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded bg-[#245B45] text-white text-[10px] font-mono font-semibold tracking-wider uppercase">
                      {product.brand}
                    </span>
                  </div>

                  <div className="absolute top-2.5 right-2.5 z-10">
                    <span className="px-2 py-0.5 rounded bg-[#FFFFFF]/90 text-[#252A27] text-[10px] font-mono border border-[#E8EBE7]">
                      {product.availability}
                    </span>
                  </div>

                  {/* Quick View Button on Hover */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        if (onQuickView) onQuickView(product)
                      }}
                      className="px-3.5 py-1.5 rounded-md bg-[#FFFFFF] text-[#252A27] text-xs font-semibold shadow-md hover:bg-[#F8F9F6] flex items-center gap-1.5 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#245B45]" />
                      <span>Quick View</span>
                    </button>
                  </div>
                </div>

                {/* Product Content Details */}
                <div className="space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#737A74]">
                      <span>{product.category}</span>
                      <span className="font-semibold text-[#245B45]">{product.wattage}</span>
                    </div>

                    <h3 className="text-sm font-semibold text-[#252A27] group-hover:text-[#245B45] transition-colors line-clamp-2">
                      {product.name}
                    </h3>

                    <p className="text-xs text-[#737A74] line-clamp-1">
                      {product.specs}
                    </p>
                  </div>

                  {/* Price Row & Add to Cart */}
                  <div className="pt-3 border-t border-[#E8EBE7] space-y-2.5">
                    <div className="flex items-baseline space-x-2">
                      <span className="text-lg font-bold text-[#245B45] font-sans">
                        ₹{product.priceINR.toLocaleString('en-IN')}
                      </span>
                      {product.originalPriceINR && (
                        <span className="text-xs font-mono text-[#737A74] line-through">
                          ₹{product.originalPriceINR.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => handleAdd(e, product)}
                        className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold tracking-wide flex items-center justify-center space-x-1.5 transition-all ${
                          isAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#245B45] hover:bg-[#1D4A38] text-white shadow-xs'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5 text-[#E8B94B]" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          if (onViewDetails) onViewDetails(product.id)
                        }}
                        className="py-2 px-2.5 rounded-lg border border-[#E8EBE7] bg-[#FFFFFF] hover:bg-[#F8F9F6] text-[#252A27] text-xs font-medium transition-colors"
                        title="View Full Specifications"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
