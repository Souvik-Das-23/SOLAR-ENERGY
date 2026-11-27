import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, Truck, ShieldCheck, Zap, Phone, Mail, ArrowRight, Sparkles } from 'lucide-react'

export default function BuyNowModal({ orderData, onClose }) {
  const [pincode, setPincode] = useState('560001')
  const [isCheckingPincode, setIsCheckingPincode] = useState(false)
  const [pincodeMessage, setPincodeMessage] = useState('Express dispatch available to Bengaluru (2-3 business days)')

  if (!orderData) return null

  const totalPrice = (orderData.priceINR || 0) * (orderData.configuredQuantity || 1)

  const handleCheckPincode = (e) => {
    e.preventDefault()
    setIsCheckingPincode(true)
    setTimeout(() => {
      setIsCheckingPincode(false)
      setPincodeMessage(`Delivery verified to Pincode ${pincode} via Heavy Transit Fleet with Hydraulic Tail-Lift`)
    }, 600)
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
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
          className="relative w-full max-w-xl bg-[#FAF8F5] border border-[#DDD6C8] rounded-2xl p-6 sm:p-8 z-10 shadow-2xl overflow-hidden my-auto text-[#202722]"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full text-[#8E94A0] hover:text-[#153D32] bg-white border border-[#DDD6C8] transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#153D32] font-semibold">
                Direct Hardware Acquisition (Demo)
              </span>
              <h2 className="text-2xl font-light text-[#153D32]">
                Order Summary & Logistics
              </h2>
            </div>

            {/* Configured Item Preview */}
            <div className="p-4 rounded-xl bg-white border border-[#DDD6C8] flex gap-4 items-center">
              <img
                src={orderData.image}
                alt={orderData.name}
                className="w-20 h-20 rounded-lg object-cover bg-neutral-100 border border-[#DDD6C8] shrink-0"
              />
              <div className="flex-1 min-w-0 space-y-1">
                <span className="text-[10px] font-mono uppercase text-[#E9B949] font-semibold">
                  {orderData.brand}
                </span>
                <h4 className="text-sm font-semibold text-[#153D32] truncate">
                  {orderData.name}
                </h4>
                <div className="text-xs text-[#556058] flex flex-wrap gap-2">
                  <span>Capacity: {orderData.configuredWattage}</span>
                  <span>•</span>
                  <span>Finish: {orderData.configuredVariant}</span>
                  <span>•</span>
                  <span>Qty: {orderData.configuredQuantity || 1}</span>
                </div>
              </div>
            </div>

            {/* Pincode Logistics Checker */}
            <form onSubmit={handleCheckPincode} className="space-y-2">
              <label className="text-xs font-mono uppercase text-[#153D32] font-semibold block">
                Delivery Pincode Verification
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="flex-1 bg-white border border-[#DDD6C8] rounded-xl px-4 py-2.5 text-xs text-[#202722] font-mono focus:outline-none focus:border-[#153D32]"
                />
                <button
                  type="submit"
                  disabled={isCheckingPincode}
                  className="px-4 py-2.5 rounded-xl bg-[#153D32] text-white text-xs font-medium hover:bg-[#1E4D40] transition-colors"
                >
                  {isCheckingPincode ? 'Checking...' : 'Check'}
                </button>
              </div>
              <p className="text-[11px] text-emerald-700 flex items-center gap-1.5 font-mono">
                <Truck className="w-3.5 h-3.5" />
                <span>{pincodeMessage}</span>
              </p>
            </form>

            {/* Cost Breakdown */}
            <div className="p-4 rounded-xl bg-white border border-[#DDD6C8] space-y-2 text-xs">
              <div className="flex justify-between text-[#556058]">
                <span>Unit Base Price</span>
                <span className="font-mono">₹{orderData.priceINR?.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#556058]">
                <span>Configured Quantity</span>
                <span className="font-mono">× {orderData.configuredQuantity || 1}</span>
              </div>
              <div className="flex justify-between text-[#556058]">
                <span>Transit Insurance & GST</span>
                <span className="text-emerald-700 font-mono">Included</span>
              </div>
              <div className="pt-2 border-t border-[#DDD6C8] flex justify-between text-base font-semibold text-[#153D32]">
                <span>Payable Total</span>
                <span className="font-sans text-xl text-[#153D32]">
                  ₹{totalPrice.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Phase 04 Status Notice */}
            <div className="p-3.5 rounded-xl bg-[#E9B949]/15 border border-[#E9B949]/30 text-xs text-[#7A570E] leading-relaxed">
              <span className="font-semibold block mb-0.5">Phase 04 Notice:</span>
              This is a frontend demonstration interaction. Payment gateway and backend processing are omitted according to task guidelines.
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="w-1/3 py-3 rounded-xl border border-[#DDD6C8] text-[#556058] hover:bg-white text-xs font-medium transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert(`Phase 04 Demo: Your specification request for ${orderData.name} (Qty: ${orderData.configuredQuantity || 1}, Total: ₹${totalPrice.toLocaleString('en-IN')}) has been registered!`)
                  onClose()
                }}
                className="flex-1 py-3 px-4 rounded-xl bg-[#153D32] hover:bg-[#1E4D40] text-white text-xs font-semibold tracking-wide flex items-center justify-center space-x-2 shadow-lg transition-colors"
              >
                <span>Confirm Architectural Specification</span>
                <ArrowRight className="w-4 h-4 text-[#E9B949]" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
