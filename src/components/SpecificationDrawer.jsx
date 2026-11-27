import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Trash2, ArrowRight, ShieldCheck, Sun } from 'lucide-react'

export default function SpecificationDrawer({ isOpen, onClose, cartItems, onRemoveItem, onClearCart }) {
  const totalAmount = cartItems.reduce((acc, item) => acc + (item.priceINR || 0), 0)

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-screen max-w-md bg-[#0D0F14] border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl text-white"
            >
              {/* Header */}
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <div className="flex items-center space-x-2">
                    <Sun className="w-4 h-4 text-amber-400" />
                    <h2 className="text-sm font-mono tracking-widest uppercase text-white font-medium">
                      Specification Bag ({cartItems.length})
                    </h2>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-white/5 transition-colors"
                    aria-label="Close specification bag"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Items List */}
                <div className="mt-6 space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                  {cartItems.length === 0 ? (
                    <div className="py-16 text-center space-y-3">
                      <div className="w-12 h-12 rounded-full bg-white/5 mx-auto flex items-center justify-center text-neutral-500">
                        <Sun className="w-6 h-6" />
                      </div>
                      <p className="text-sm text-neutral-400">
                        Your specification bag is currently empty.
                      </p>
                      <p className="text-xs text-neutral-400">
                        Browse the hardware catalog to add items.
                      </p>
                    </div>
                  ) : (
                    cartItems.map((item, idx) => (
                      <div
                        key={`${item.id}-${idx}`}
                        className="flex gap-4 p-3.5 rounded-lg bg-[#141720] border border-white/5"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded bg-neutral-900 border border-white/10 shrink-0"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] font-mono uppercase text-amber-400">
                              {item.category}
                            </span>
                            <h4 className="text-xs font-medium text-white truncate">
                              {item.name}
                            </h4>
                            <div className="text-xs font-mono text-neutral-300 mt-1">
                              {item.formattedPrice}
                            </div>
                          </div>
                          <button
                            onClick={() => onRemoveItem(idx)}
                            className="self-end text-[10px] text-neutral-400 hover:text-rose-400 flex items-center space-x-1 transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Footer Summary */}
              {cartItems.length > 0 && (
                <div className="pt-6 border-t border-white/10 space-y-4">
                  <div className="space-y-1.5 text-xs text-neutral-400">
                    <div className="flex justify-between">
                      <span>Subtotal (Hardware)</span>
                      <span className="text-white font-mono">
                        ₹{totalAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Est. GST & Shipping</span>
                      <span className="text-neutral-400 font-mono">Calculated on quote</span>
                    </div>
                  </div>

                  <div className="flex justify-between text-base font-medium text-white pt-2 border-t border-white/5">
                    <span>Estimated Total</span>
                    <span className="font-sans text-amber-400">
                      ₹{totalAmount.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {/* Phase 01 Notice */}
                  <div className="p-3 rounded bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200/90 leading-tight">
                    <span className="font-semibold block mb-0.5">Phase 01 Showcase:</span>
                    Interactive specification bag demonstration. E-commerce checkout and payment gateway are scheduled for Phase 02.
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={onClearCart}
                      className="px-4 py-3 rounded bg-white/5 hover:bg-white/10 text-neutral-300 text-xs transition-colors"
                    >
                      Clear
                    </button>
                    <button
                      onClick={() => {
                        alert("Phase 01 Notice: Order quotation requests will be enabled in Phase 02. Your hardware specification has been saved.")
                      }}
                      className="flex-1 py-3 px-4 rounded bg-amber-400 hover:bg-amber-300 text-black text-xs font-semibold tracking-wide flex items-center justify-center space-x-2 transition-colors"
                    >
                      <span>Request Architectural Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}
