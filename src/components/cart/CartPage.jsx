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

export default function CartPage({ onNavigateHome, onNavigateShop }) {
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

  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false)
  const [couponInput, setCouponInput] = useState('')

  const handleApplyCoupon = (e) => {
    e.preventDefault()
    applyPromoCode(couponInput)
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#202722] pt-28 pb-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-12">
        
        {/* Minimal Breadcrumb Navigation */}
        <nav aria-label="Breadcrumbs" className="flex items-center space-x-2 text-xs font-mono text-[#6A786E]">
          <button
            onClick={onNavigateHome}
            className="hover:text-[#153D32] transition-colors uppercase tracking-wider"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#8E94A0]" />
          <button
            onClick={onNavigateShop}
            className="hover:text-[#153D32] transition-colors uppercase tracking-wider"
          >
            Shop
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#8E94A0]" />
          <span className="text-[#153D32] font-semibold uppercase tracking-wider">
            Shopping Bag
          </span>
        </nav>

        {/* Editorial Heading */}
        <div className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#153D32] font-semibold bg-[#153D32]/10 px-3 py-1 rounded-full inline-block">
            Architectural Hardware Manifest
          </span>
          <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-[#153D32] font-sans">
            Your Shopping Bag
          </h1>
          <p className="text-sm text-[#556058] font-light">
            Review your selected photovoltaic hardware, storage units, and balance of system components.
          </p>
        </div>

        {/* Empty Bag State */}
        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-24 text-center rounded-3xl bg-white border border-[#DDD6C8] p-8 sm:p-14 space-y-6 max-w-2xl mx-auto shadow-sm"
          >
            <div className="relative w-24 h-24 mx-auto rounded-full bg-[#153D32]/10 border border-[#E9B949]/40 flex items-center justify-center">
              <Sun className="w-12 h-12 text-[#E9B949] stroke-[1.5]" />
              <div className="absolute inset-0 rounded-full blur-xl bg-[#E9B949]/20" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-light text-[#153D32] font-sans">
                Your bag is waiting.
              </h2>
              <p className="text-sm text-[#556058] font-light max-w-md mx-auto leading-relaxed">
                Discover high-yield photovoltaic modules, smart inverters, and modular energy banks to begin your clean energy transition.
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={onNavigateShop}
                className="px-8 py-3.5 rounded-xl bg-[#153D32] hover:bg-[#1E4D40] text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-lg shadow-[#153D32]/20 inline-flex items-center space-x-2"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 text-[#E9B949]" />
              </button>
            </div>
          </motion.div>
        ) : (
          /* Main Cart Content: Products List + Sticky Order Summary */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Products Table / List (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Items Card List */}
              <div className="rounded-2xl bg-white border border-[#DDD6C8] shadow-sm overflow-hidden divide-y divide-[#DDD6C8]">
                {cart.map((item) => {
                  const itemSubtotal = (item.priceINR || 0) * (item.quantity || 1)

                  return (
                    <motion.div
                      layout
                      key={item.cartItemId}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="p-5 sm:p-7 flex flex-col sm:flex-row gap-5 sm:items-center justify-between"
                    >
                      {/* Thumbnail & Info */}
                      <div className="flex gap-4 items-start sm:items-center flex-1 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover bg-neutral-100 border border-[#DDD6C8] shrink-0"
                        />
                        <div className="space-y-1 min-w-0 flex-1">
                          <span className="text-[10px] font-mono uppercase text-[#E9B949] font-semibold tracking-wider block">
                            {item.brand} • {item.category}
                          </span>
                          <h3 className="text-base font-medium text-[#153D32] truncate">
                            {item.name}
                          </h3>
                          <div className="text-xs font-mono text-[#6A786E]">
                            {item.configuredWattage} • {item.configuredVariant}
                          </div>
                          <div className="text-xs text-[#8E94A0] font-mono">
                            Unit Price: ₹{item.priceINR?.toLocaleString('en-IN')}
                          </div>
                        </div>
                      </div>

                      {/* Quantity Selector & Item Subtotal */}
                      <div className="flex items-center justify-between sm:justify-end gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#DDD6C8]/60">
                        {/* Quantity controls */}
                        <div className="flex items-center border border-[#DDD6C8] rounded-xl bg-[#FAF8F5]">
                          <button
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                            className="px-3 py-2 text-[#202722] hover:bg-[#EDE8DC] rounded-l-xl transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 font-mono text-xs font-semibold text-[#153D32]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                            className="px-3 py-2 text-[#202722] hover:bg-[#EDE8DC] rounded-r-xl transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Individual Item Subtotal */}
                        <div className="text-right min-w-[5.5rem]">
                          <div className="text-xs font-mono text-[#8E94A0]">Subtotal</div>
                          <div className="text-base font-semibold text-[#153D32] font-sans">
                            ₹{itemSubtotal.toLocaleString('en-IN')}
                          </div>
                        </div>

                        {/* Remove Action */}
                        <button
                          onClick={() => removeFromCart(item.cartItemId)}
                          className="p-2 text-[#8E94A0] hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              {/* Bottom Actions: Continue Shopping & Clear All */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={onNavigateShop}
                  className="flex items-center space-x-2 text-xs font-medium text-[#153D32] hover:text-[#0B1B14] uppercase tracking-wider transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Continue Shopping</span>
                </button>

                <button
                  onClick={clearCart}
                  className="text-xs font-mono text-[#8E94A0] hover:text-rose-600 transition-colors"
                >
                  Clear Bag
                </button>
              </div>
            </div>

            {/* Right Sticky Order Summary (4 cols) */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              
              <div className="rounded-2xl bg-white border border-[#DDD6C8] p-6 sm:p-7 shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-[#DDD6C8] pb-4">
                  <h2 className="text-lg font-medium text-[#153D32]">
                    Order Summary
                  </h2>
                  <span className="text-xs font-mono text-[#6A786E]">
                    {cartCount} items
                  </span>
                </div>

                {/* Calculation Rows */}
                <div className="space-y-3 text-xs text-[#556058]">
                  <div className="flex justify-between">
                    <span>Hardware Subtotal</span>
                    <span className="font-mono text-[#153D32] font-medium">
                      ₹{subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {totalDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Total Savings & Grants</span>
                      <span className="font-mono font-medium">
                        -₹{totalDiscount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5 text-[#E9B949]" />
                      <span>Estimated Delivery</span>
                    </span>
                    <span className="font-mono text-emerald-700 font-semibold">
                      FREE Priority
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>GST (13.8% Included)</span>
                    <span className="font-mono text-[#6A786E]">
                      ₹{Math.round(subtotal * 0.138).toLocaleString('en-IN')}
                    </span>
                  </div>

                  {/* Coupon Application */}
                  <div className="pt-2">
                    {appliedPromo ? (
                      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs text-emerald-800">
                        <div>
                          <span className="font-semibold">{appliedPromo.code}</span>
                          <span className="block text-[11px] text-emerald-600">{appliedPromo.label}</span>
                        </div>
                        <button
                          onClick={removePromoCode}
                          className="text-xs text-emerald-700 hover:text-emerald-900 font-medium"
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
                            className="flex-1 bg-[#FAF8F5] border border-[#DDD6C8] rounded-xl px-3 py-2 text-xs text-[#202722] font-mono focus:outline-none focus:border-[#153D32] uppercase"
                          />
                          <button
                            type="submit"
                            className="px-4 py-2 rounded-xl bg-[#153D32] text-white text-xs font-medium hover:bg-[#1E4D40] transition-colors"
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
                  <div className="pt-4 border-t border-[#DDD6C8] flex justify-between items-baseline text-base font-semibold text-[#153D32]">
                    <span>Total Amount</span>
                    <div className="text-right">
                      <span className="text-2xl font-sans text-[#153D32] font-semibold">
                        ₹{totalAmount.toLocaleString('en-IN')}
                      </span>
                      <span className="block text-[10px] font-mono text-[#8E94A0] font-normal">
                        Includes GST & transit insurance
                      </span>
                    </div>
                  </div>
                </div>

                {/* Phase 05 Frontend Checkout Action */}
                <button
                  onClick={() => setCheckoutModalOpen(true)}
                  className="w-full py-4 rounded-xl bg-[#E9B949] hover:bg-[#DEAC3D] text-neutral-950 text-xs font-semibold tracking-wider uppercase shadow-lg shadow-[#E9B949]/20 flex items-center justify-center space-x-2 transition-all"
                >
                  <span>Proceed to Quote Checkout (Demo)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Assurance Trust Badges */}
                <div className="space-y-2 pt-2 border-t border-[#DDD6C8] text-xs text-[#556058]">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-[#153D32] shrink-0" />
                    <span>30-Year Performance Linear Guarantee</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Truck className="w-4 h-4 text-[#E9B949] shrink-0" />
                    <span>Hydraulic Tailgate Pan-India Logistics</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-[#153D32] shrink-0" />
                    <span>DISCOM PM Surya Ghar Subsidy Ready</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

      </div>

      {/* Checkout Demo Modal */}
      <AnimatePresence>
        {checkoutModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCheckoutModalOpen(false)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-[#FAF8F5] border border-[#DDD6C8] rounded-2xl p-6 sm:p-8 z-10 shadow-2xl text-[#202722] space-y-6 my-auto"
            >
              <div className="flex items-center justify-between border-b border-[#DDD6C8] pb-4">
                <div className="flex items-center space-x-2">
                  <Sun className="w-5 h-5 text-[#E9B949]" />
                  <h3 className="text-lg font-medium text-[#153D32]">
                    Architectural Order Quotation
                  </h3>
                </div>
                <button
                  onClick={() => setCheckoutModalOpen(false)}
                  className="p-1 rounded-full text-[#8E94A0] hover:text-[#153D32]"
                >
                  <ArrowRight className="w-5 h-5 rotate-45" />
                </button>
              </div>

              <div className="space-y-3 text-xs text-[#556058]">
                <p>
                  Your specification manifest of <strong className="text-[#153D32]">{cartCount} items</strong> amounting to <strong className="text-[#153D32]">₹{totalAmount.toLocaleString('en-IN')}</strong> has been pre-configured.
                </p>
                <div className="p-3.5 rounded-xl bg-[#E9B949]/15 border border-[#E9B949]/30 text-xs text-[#7A570E]">
                  <strong className="block mb-0.5">Phase 05 Frontend Demo:</strong>
                  Real payment gateway, database, and backend processing are omitted according to specifications.
                </div>
              </div>

              <button
                onClick={() => {
                  alert('Phase 05 Demo: Your quote inquiry has been submitted! An engineer will review your irradiance profile.')
                  setCheckoutModalOpen(false)
                }}
                className="w-full py-3.5 rounded-xl bg-[#153D32] text-white font-semibold text-xs tracking-wider uppercase hover:bg-[#1E4D40] transition-colors"
              >
                Submit Formal Inquiry
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
