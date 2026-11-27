import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ChevronRight,
  ShieldCheck,
  Truck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sun,
  CreditCard,
  Building,
  Smartphone,
  Info
} from 'lucide-react'
import { useCart } from '../../context/CartContext'

export default function CheckoutPage({ onNavigateHome, onNavigateShop, onOrderPlaced }) {
  const { cart, subtotal, totalDiscount, totalAmount, clearCart } = useCart()

  const [formData, setFormData] = useState({
    fullName: 'Rajesh Sharma',
    email: 'rajesh.sharma@example.com',
    phone: '+91 98765 43210',
    address: 'Plot 42, Green Glen Layout, Bellandur',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560103',
    discomProvider: 'BESCOM (Bangalore Electricity Supply Company)',
    consumerNumber: 'BES-78492019',
    claimSubsidy: true,
    paymentMethod: 'upi' // 'upi' | 'card' | 'netbanking' | 'emi'
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      const orderId = `SE-2026-${Math.floor(100000 + Math.random() * 900000)}`
      const orderDetails = {
        orderId,
        date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
        items: [...cart],
        shipping: formData,
        subtotal,
        discount: totalDiscount,
        total: totalAmount,
        subsidyClaimed: formData.claimSubsidy ? '₹78,000 (PM Surya Ghar Direct Transfer)' : 'None'
      }
      clearCart()
      setIsSubmitting(false)
      if (onOrderPlaced) {
        onOrderPlaced(orderDetails)
      }
    }, 1200)
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] text-[#252A27] pt-28 pb-32 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center p-8 space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#F8F9F6] border border-[#E8EBE7] mx-auto flex items-center justify-center">
            <Sun className="w-8 h-8 text-[#E8B94B]" />
          </div>
          <h2 className="text-2xl font-bold text-[#252A27]">Your cart is empty</h2>
          <p className="text-sm text-[#737A74]">
            Select your preferred solar panels, inverters or storage solutions before checking out.
          </p>
          <button
            onClick={onNavigateShop}
            className="px-6 py-3 rounded-lg bg-[#245B45] hover:bg-[#1e4d3a] text-white text-xs font-semibold uppercase tracking-wider shadow-sm"
          >
            Explore Solar Catalog
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#252A27] pt-28 pb-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-10">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumbs" className="flex items-center space-x-2 text-xs font-mono text-[#737A74]">
          <button onClick={onNavigateHome} className="hover:text-[#245B45] transition-colors uppercase">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#A5ADA7]" />
          <button onClick={onNavigateShop} className="hover:text-[#245B45] transition-colors uppercase">
            Shop
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#A5ADA7]" />
          <span className="text-[#245B45] font-semibold uppercase">
            Secure Checkout
          </span>
        </nav>

        {/* Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#245B45]/10 border border-[#245B45]/20 text-[11px] font-mono uppercase text-[#245B45] font-semibold">
            <Lock className="w-3.5 h-3.5 text-[#245B45]" />
            256-Bit Encrypted Secure Checkout
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#252A27]">
            Complete Your Solar Order
          </h1>
          <p className="text-sm text-[#737A74]">
            Provide delivery coordinates and DISCOM net-metering details for certified subsidy clearance.
          </p>
        </div>

        {/* 2-Column Checkout Layout */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Delivery & DISCOM details (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Shipping Address */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#E8EBE7] shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-[#E8EBE7] pb-4">
                <h3 className="text-base font-bold text-[#252A27] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#245B45] text-white text-xs flex items-center justify-center font-bold">1</span>
                  Delivery & Site Coordinates
                </h3>
                <span className="text-xs font-mono text-[#737A74]">Rooftop Premises</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-semibold text-[#252A27]">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E8EBE7] bg-[#F8F9F6] text-sm text-[#252A27] focus:border-[#245B45] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#252A27]">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E8EBE7] bg-[#F8F9F6] text-sm text-[#252A27] focus:border-[#245B45] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#252A27]">Mobile Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E8EBE7] bg-[#F8F9F6] text-sm text-[#252A27] focus:border-[#245B45] focus:outline-none"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-semibold text-[#252A27]">Installation Street Address *</label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E8EBE7] bg-[#F8F9F6] text-sm text-[#252A27] focus:border-[#245B45] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#252A27]">City *</label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E8EBE7] bg-[#F8F9F6] text-sm text-[#252A27] focus:border-[#245B45] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#252A27]">State *</label>
                  <input
                    type="text"
                    name="state"
                    required
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E8EBE7] bg-[#F8F9F6] text-sm text-[#252A27] focus:border-[#245B45] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#252A27]">PIN Code *</label>
                  <input
                    type="text"
                    name="pincode"
                    required
                    value={formData.pincode}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E8EBE7] bg-[#F8F9F6] text-sm text-[#252A27] focus:border-[#245B45] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: PM Surya Ghar Subsidy & DISCOM Net-Metering */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#E8EBE7] shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-[#E8EBE7] pb-4">
                <h3 className="text-base font-bold text-[#252A27] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#245B45] text-white text-xs flex items-center justify-center font-bold">2</span>
                  PM Surya Ghar Subsidy & DISCOM Net-Metering
                </h3>
                <span className="text-xs font-mono text-[#245B45] font-semibold">Government Scheme</span>
              </div>

              <div className="space-y-4">
                <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F8F9F6] border border-[#E8EBE7] cursor-pointer">
                  <input
                    type="checkbox"
                    name="claimSubsidy"
                    checked={formData.claimSubsidy}
                    onChange={handleChange}
                    className="mt-1 w-4 h-4 text-[#245B45] rounded border-gray-300 focus:ring-[#245B45]"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#252A27] block">
                      Apply for PM Surya Ghar: Muft Bijli Yojana Subsidy (Up to ₹78,000)
                    </span>
                    <span className="text-[11px] text-[#737A74] block mt-0.5">
                      We will submit the National Portal pre-approval application with your DISCOM consumer number.
                    </span>
                  </div>
                </label>

                {formData.claimSubsidy && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#252A27]">Local DISCOM Electricity Board *</label>
                      <input
                        type="text"
                        name="discomProvider"
                        value={formData.discomProvider}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#E8EBE7] bg-[#F8F9F6] text-sm text-[#252A27] focus:border-[#245B45] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#252A27]">Consumer Account ID (CA Number) *</label>
                      <input
                        type="text"
                        name="consumerNumber"
                        value={formData.consumerNumber}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#E8EBE7] bg-[#F8F9F6] text-sm text-[#252A27] focus:border-[#245B45] focus:outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Step 3: Payment Method Demo */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#E8EBE7] shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-[#E8EBE7] pb-4">
                <h3 className="text-base font-bold text-[#252A27] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#245B45] text-white text-xs flex items-center justify-center font-bold">3</span>
                  Payment Method (Frontend Demo)
                </h3>
                <span className="text-xs font-mono text-[#737A74]">Simulated</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'upi', label: 'UPI / QR', icon: Smartphone },
                  { id: 'card', label: 'Credit / Debit', icon: CreditCard },
                  { id: 'netbanking', label: 'Net Banking', icon: Building },
                  { id: 'emi', label: 'Solar EMI', icon: Sun }
                ].map((m) => {
                  const Icon = m.icon
                  const isSelected = formData.paymentMethod === m.id
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, paymentMethod: m.id })}
                      className={`p-3.5 rounded-xl border text-center flex flex-col items-center gap-2 transition-all ${
                        isSelected
                          ? 'border-[#245B45] bg-[#245B45]/5 text-[#245B45] font-semibold'
                          : 'border-[#E8EBE7] bg-[#F8F9F6] text-[#737A74] hover:border-[#245B45]/30'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-xs">{m.label}</span>
                    </button>
                  )
                })}
              </div>

              <div className="p-3 bg-[#F8F9F6] border border-[#E8EBE7] rounded-xl text-xs text-[#737A74] flex items-center gap-2">
                <Info className="w-4 h-4 text-[#245B45] shrink-0" />
                <span>
                  Demo Mode: No actual financial charge will be levied. Order confirmation will be generated immediately.
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Order Summary (5 cols) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#F8F9F6] border border-[#E8EBE7] shadow-sm space-y-6">
              <h3 className="text-base font-bold text-[#252A27] border-b border-[#E8EBE7] pb-4">
                Order Manifest ({cart.length} {cart.length === 1 ? 'item' : 'items'})
              </h3>

              {/* Items List */}
              <div className="max-h-72 overflow-y-auto space-y-3 pr-1">
                {cart.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="flex items-center gap-3 p-3 bg-white border border-[#E8EBE7] rounded-xl shadow-xs"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-contain bg-[#F8F9F6] border border-[#E8EBE7] rounded p-1"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-[#252A27] truncate">
                        {item.name}
                      </h4>
                      <p className="text-[11px] font-mono text-[#737A74]">
                        Qty: {item.quantity} • {item.configuredWattage}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#252A27] whitespace-nowrap">
                      ₹{(item.priceINR * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price Calculations */}
              <div className="space-y-2.5 pt-4 border-t border-[#E8EBE7] text-xs font-mono">
                <div className="flex justify-between text-[#737A74]">
                  <span>Hardware Subtotal</span>
                  <span className="text-[#252A27]">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {totalDiscount > 0 && (
                  <div className="flex justify-between text-[#245B45]">
                    <span>Promotional Benefit</span>
                    <span>-₹{totalDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                {formData.claimSubsidy && (
                  <div className="flex justify-between text-[#245B45] font-semibold bg-[#245B45]/10 p-2 rounded-lg">
                    <span>Govt Direct Benefit (Subsidy)</span>
                    <span>₹78,000 claimable</span>
                  </div>
                )}
                <div className="flex justify-between text-[#737A74]">
                  <span>Insured Solar Freight</span>
                  <span className="text-[#245B45] font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-[#737A74]">
                  <span>GST (Solar Surcharge 12%)</span>
                  <span>Included</span>
                </div>

                <div className="flex justify-between text-base font-bold text-[#252A27] pt-3 border-t border-[#E8EBE7]">
                  <span>Total Payable</span>
                  <span>₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-[#245B45] hover:bg-[#1e4d3a] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Generating Order Confirmation...</span>
                ) : (
                  <>
                    <span>Confirm & Authorize Order</span>
                    <ArrowRight className="w-4 h-4 text-[#E8B94B]" />
                  </>
                )}
              </button>

              {/* Customer Guarantee */}
              <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] text-[#737A74]">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#245B45]" />
                  <span>25-Yr Performance Guarantee</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#245B45]" />
                  <span>Insured Logistics</span>
                </div>
              </div>
            </div>
          </div>

        </form>

      </div>
    </div>
  )
}
