import React, { useState } from 'react'
import { Eye, ShoppingBag, Check, Star, ShieldCheck, ArrowRight } from 'lucide-react'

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

  // Horizontal List View Layout (Light Theme)
  if (viewMode === 'list') {
    return (
      <div
        onClick={handleCardClick}
        className="group cursor-pointer rounded-xl bg-[#FFFFFF] border border-[#E8EBE7] hover:border-[#D4E3DA] p-4 sm:p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between transition-all duration-300 hover:shadow-card-hover"
      >
        {/* Product Image Canvas */}
        <div className="relative w-full sm:w-52 h-48 sm:h-44 rounded-lg overflow-hidden bg-[#F8F9F6] border border-[#E8EBE7] shrink-0 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />

          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
            {product.discountPercent > 0 && (
              <span className="px-2 py-0.5 rounded bg-[#E8B94B] text-[#252A27] text-[10px] font-mono font-bold uppercase shadow-xs">
                -{product.discountPercent}% OFF
              </span>
            )}
            <span className="px-2 py-0.5 rounded bg-[#245B45] text-white text-[10px] font-mono font-semibold uppercase">
              {product.brand}
            </span>
          </div>
        </div>

        {/* Content Column */}
        <div className="flex-1 space-y-2 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono uppercase text-[#737A74]">
              {product.category}
            </span>
            <div className="flex items-center space-x-1 text-xs text-[#E8B94B]">
              <Star className="w-3.5 h-3.5 fill-current text-[#E8B94B]" />
              <span className="font-semibold text-[#252A27] font-mono">{product.rating}</span>
              <span className="text-[#737A74] text-[11px]">({product.reviewsCount})</span>
            </div>
          </div>

          <h3 className="text-base font-bold text-[#252A27] group-hover:text-[#245B45] transition-colors truncate">
            {product.name}
          </h3>

          <p className="text-xs text-[#737A74] line-clamp-2 leading-relaxed">
            {product.specs}
          </p>

          <div className="flex items-center space-x-2 text-[11px] text-[#245B45] pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#245B45]" />
            <span className="font-medium">{product.warranty}</span>
          </div>
        </div>

        {/* Price & Action Row */}
        <div className="sm:text-right space-y-3 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#E8EBE7] w-full sm:w-auto">
          <div>
            <div className="text-xl font-bold text-[#245B45] font-sans">
              ₹{product.priceINR.toLocaleString('en-IN')}
            </div>
            {product.originalPriceINR && (
              <div className="text-xs font-mono text-[#737A74] line-through">
                ₹{product.originalPriceINR.toLocaleString('en-IN')}
              </div>
            )}
            <span className="text-[10px] text-[#737A74] block mt-0.5 font-mono">
              Incl. GST & Insurance
            </span>
          </div>

          <div className="flex items-center sm:justify-end gap-2" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => onQuickView(product)}
              className="py-2 px-3 rounded-lg border border-[#E8EBE7] hover:bg-[#F8F9F6] text-[#252A27] text-xs font-medium flex items-center gap-1 transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-[#245B45]" />
              <span>Quick View</span>
            </button>

            <button
              onClick={handleAdd}
              className={`py-2 px-4 rounded-lg text-xs font-semibold tracking-wide flex items-center gap-1.5 transition-all ${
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
          </div>
        </div>
      </div>
    )
  }

  // Grid View Layout (Light Theme, Default)
  return (
    <div
      onClick={handleCardClick}
      className="group cursor-pointer rounded-xl bg-[#FFFFFF] border border-[#E8EBE7] hover:border-[#D4E3DA] p-4 flex flex-col justify-between transition-all duration-300 hover:shadow-card-hover"
    >
      {/* Product Image Canvas */}
      <div className="relative w-full h-52 sm:h-56 rounded-lg overflow-hidden bg-[#F8F9F6] border border-[#E8EBE7] mb-4 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-500"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          {product.discountPercent > 0 && (
            <span className="px-2 py-0.5 rounded bg-[#E8B94B] text-[#252A27] text-[10px] font-mono font-bold uppercase shadow-xs">
              -{product.discountPercent}% OFF
            </span>
          )}
          <span className="px-2 py-0.5 rounded bg-[#245B45] text-white text-[10px] font-mono font-semibold uppercase">
            {product.brand}
          </span>
        </div>

        <div className="absolute top-2.5 right-2.5 z-10">
          <span className="px-2 py-0.5 rounded bg-[#FFFFFF]/90 text-[#252A27] text-[10px] font-mono border border-[#E8EBE7]">
            {product.availability}
          </span>
        </div>

        {/* Quick View Button on Hover */}
        <div
          className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => onQuickView(product)}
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
              onClick={handleAdd}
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
              title="View Product Specifications"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
