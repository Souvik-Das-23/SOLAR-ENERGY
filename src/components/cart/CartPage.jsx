import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  Sun,
  ShieldCheck,
  Truck,
  Tag,
  Check,
  AlertCircle,
  ChevronRight,
  Sparkles
} from 'lucide-react'
import { useCart } from '../../context/CartContext'

export default function CartPage({ onNavigateHome, onNavigateShop, onNavigateCheckout }) {
  const {
    cart,
    cartCount,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    catalogDiscount,
    promoDiscount,
    totalDiscount,
    estimatedDelivery,
    totalAmount,
    promoCode,
    setPromoCode,
    appliedPromo,
    promoError,
    applyPromoCode,
    removePromoCode
  } = useCart()

  const [couponInput, setCouponInput] = useState('')

  const handleApplyCoupon = (e) => {
    e.preventDefault()
    applyPromoCode(couponInput)
  }

  const handleProceedToCheckout = () => {
    if (onNavigateCheckout) {
      onNavigateCheckout()
    }
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#252A27] pt-28 pb-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-12">
        
        {/* Minimal Breadcrumb Navigation */}
        <nav aria-label="Breadcrumbs" className="flex items-center space-x-2 text-xs font-mono text-[#737A74]">
          <button
            onClick={onNavigateHome}
            className="hover:text-[#245B45] transition-colors uppercase tracking-wider"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#A5ADA7]" />
          <button
            onClick={onNavigateShop}
            className="hover:text-[#245B45] transition-colors uppercase tracking-wider"
          >
            Shop
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#A5ADA7]" />
          <span className="text-[#245B45] font-semibold uppercase tracking-wider">
            Shopping Bag
          </span>
        </nav>

        {/* Editorial Heading */}
        <div className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#245B45] font-semibold bg-[#245B45]/10 px-3 py-1 rounded-full inline-block">
            Hardware Manifest
          </span>
          <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-[#252A27] font-sans">
            Your Shopping Bag
          </h1>
          <p className="text-sm text-[#737A74]">
            Review your selected solar panels, inverters, storage batteries, and complete turnkey kits.
          </p>
        </div>

        {/* Empty Bag State */}
        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-24 text-center rounded-3xl bg-[#F8F9F6] border border-[#E8EBE7] p-8 sm:p-14 space-y-6 max-w-2xl mx-auto shadow-sm"
          >
            <div className="relative w-24 h-24 mx-auto rounded-full bg-white border border-[#E8EBE7] flex items-center justify-center">
              <Sun className="w-12 h-12 text-[#E8B94B]" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#252A27] font-sans">
                Your bag is waiting.
              </h2>
              <p className="text-xs sm:text-sm text-[#737A74] max-w-md mx-auto">
                Explore high-efficiency solar modules, hybrid inverters, and lithium solar batteries engineered for Indian residential rooftops.
              </p>
            </div>

            <button
              onClick={onNavigateShop}
              className="px-8 py-4 rounded-xl bg-[#245B45] hover:bg-[#1e4d3a] text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-sm"
            >
              Explore Solar Hardware
            </button>
          </motion.div>
        ) : (
          /* Main Cart Content Grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Column: Item Manifest (8 cols) */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E8EBE7]">
                <span className="text-xs font-mono uppercase text-[#737A74]">
                  {cartCount} {cartCount === 1 ? 'Hardware Item' : 'Hardware Items'}
                </span>
                <button
                  onClick={clearCart}
                  className="text-xs font-mono text-[#737A74] hover:text-rose-600 transition-colors"
                >
                  Clear Bag
                </button>
              </div>

              {/* Items List */}
              <div className="space-y-4">
                {cart.map((item) => (
                  <motion.div
                    layout
                    key={item.cartItemId}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E8EBE7] shadow-sm flex flex-col sm:flex-row gap-5 items-start justify-between hover:border-[#245B45]/30 transition-colors"
                  >
                    {/* Thumbnail Image */}
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-[#F8F9F6] border border-[#E8EBE7] p-2 flex items-center justify-center shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#245B45] bg-[#245B45]/10 px-2 py-0.5 rounded">
                          {item.brand}
                        </span>
                        <span className="text-[10px] font-mono text-[#737A74]">
                          {item.category}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-semibold text-[#252A27]">
                        {item.name}
                      </h3>

                      <div className="text-xs font-mono text-[#737A74] flex flex-wrap gap-x-3 gap-y-1">
                        <span>Config: <strong className="text-[#252A27]">{item.configuredWattage}</strong></span>
                        <span>Tier: <strong className="text-[#252A27]">{item.configuredVariant}</strong></span>
                      </div>

                      <div className="text-xs font-mono text-[#737A74] pt-1">
                        Unit Price: <span className="text-[#252A27] font-semibold">₹{item.priceINR.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    {/* Quantity Controls & Item Subtotal */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#E8EBE7]">
                      <div className="text-right">
                        <span className="text-base sm:text-lg font-bold text-[#252A27]">
                          ₹{(item.priceINR * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>

                      <div className="flex items-center border border-[#E8EBE7] rounded-lg bg-[#F8F9F6] text-xs">
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="p-2 text-[#737A74] hover:text-[#252A27] transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 font-mono font-bold text-xs text-[#252A27]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="p-2 text-[#737A74] hover:text-[#252A27] transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="text-xs font-mono text-[#737A74] hover:text-rose-600 flex items-center space-x-1 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Continue Shopping Link */}
              <div className="pt-4">
                <button
                  onClick={onNavigateShop}
                  className="inline-flex items-center space-x-2 text-xs font-mono text-[#245B45] hover:underline font-semibold"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Continue Exploring Solar Hardware</span>
                </button>
              </div>
            </div>

            {/* Right Column: Order Summary (4 cols) */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="p-6 sm:p-8 rounded-3xl bg-[#F8F9F6] border border-[#E8EBE7] shadow-sm space-y-6">
                <h2 className="text-lg font-semibold text-[#252A27]">
                  Order Summary
                </h2>

                {/* Calculation Rows */}
                <div className="space-y-3 text-xs font-mono">
                  <div className="flex justify-between text-[#737A74]">
                    <span>Hardware Subtotal</span>
                    <span className="text-[#252A27] font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>

                  {catalogDiscount > 0 && (
                    <div className="flex justify-between text-[#245B45]">
                      <span>Brand Catalog Discount</span>
                      <span>-₹{catalogDiscount.toLocaleString('en-IN')}</span>
                    </div>
                  )}

                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-[#245B45]">
                      <span>Voucher Promo ({appliedPromo})</span>
                      <span>-₹{promoDiscount.toLocaleString('en-IN')}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-[#737A74]">
                    <span>Insured Freight & Racking</span>
                    <span className="text-[#245B45] font-semibold">FREE</span>
                  </div>

                  {/* Promo Code Box */}
                  <div className="pt-2 border-t border-[#E8EBE7]">
                    {appliedPromo ? (
                      <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#245B45]/10 border border-[#245B45]/20 text-xs">
                        <span className="font-mono text-[#245B45] flex items-center gap-1.5 font-semibold">
                          <Tag className="w-3.5 h-3.5" />
                          {appliedPromo} (Applied)
                        </span>
                        <button
                          onClick={removePromoCode}
                          className="text-xs text-[#737A74] hover:text-rose-600 font-mono"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Coupon (e.g. SOLAR5)"
                            value={couponInput}
                            onChange={(e) => setCouponInput(e.target.value)}
                            className="flex-1 bg-white border border-[#E8EBE7] rounded-xl px-3 py-2 text-xs text-[#252A27] font-mono focus:outline-none focus:border-[#245B45] uppercase"
                          />
                          <button
                            type="submit"
                            className="px-4 py-2 rounded-xl bg-[#245B45] text-white text-xs font-semibold hover:bg-[#1e4d3a] transition-colors"
                          >
                            Apply
                          </button>
                        </div>
                        {promoError && (
                          <p className="text-[11px] text-rose-600 font-mono">{promoError}</p>
                        )}
                      </form>
                    )}
                  </div>

                  {/* Total Amount Row */}
                  <div className="pt-4 border-t border-[#E8EBE7] flex justify-between items-baseline text-base font-semibold text-[#252A27]">
                    <span>Total Amount</span>
                    <div className="text-right">
                      <span className="text-2xl font-sans text-[#252A27] font-bold">
                        ₹{totalAmount.toLocaleString('en-IN')}
                      </span>
                      <span className="block text-[10px] font-mono text-[#737A74] font-normal">
                        Includes GST & transit insurance
                      </span>
                    </div>
                  </div>
                </div>

                {/* Proceed to Checkout Action */}
                <button
                  onClick={handleProceedToCheckout}
                  className="w-full py-4 rounded-xl bg-[#245B45] hover:bg-[#1e4d3a] text-white text-xs font-semibold tracking-wider uppercase shadow-md flex items-center justify-center space-x-2 transition-all"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4 text-[#E8B94B]" />
                </button>

                {/* Assurance Trust Badges */}
                <div className="space-y-2 pt-2 border-t border-[#E8EBE7] text-xs text-[#737A74]">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-[#245B45] shrink-0" />
                    <span>25-Year Performance Linear Guarantee</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Truck className="w-4 h-4 text-[#245B45] shrink-0" />
                    <span>Secure Pan-India Logistics</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-[#E8B94B] shrink-0" />
                    <span>PM Surya Ghar Subsidy Ready</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  )
}
