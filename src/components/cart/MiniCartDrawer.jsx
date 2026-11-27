import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Trash2, ArrowRight, Sun, ShoppingBag, Plus, Minus, ArrowLeft } from 'lucide-react'
import { useCart } from '../../context/CartContext'

export default function MiniCartDrawer({ onNavigateCart, onNavigateShop }) {
  const {
    cart,
    cartCount,
    isMiniCartOpen,
    closeMiniCart,
    updateQuantity,
    removeFromCart,
    subtotal
  } = useCart()

  const handleViewCart = () => {
    closeMiniCart()
    if (onNavigateCart) {
      onNavigateCart()
    }
  }

  const handleContinueShopping = () => {
    closeMiniCart()
    if (onNavigateShop) {
      onNavigateShop()
    }
  }

  return (
    <AnimatePresence>
      {isMiniCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMiniCart}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-screen max-w-md bg-[#0F1411] border-l border-[#242E28] flex flex-col justify-between shadow-2xl text-[#F7F6F0]"
            >
              {/* Drawer Top Header */}
              <div className="p-6 border-b border-[#242E28] flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#153D32]/60 border border-[#E9B949]/30 flex items-center justify-center">
                    <Sun className="w-4 h-4 text-[#E9B949]" />
                  </div>
                  <div>
                    <h2 className="text-sm font-sans font-medium uppercase tracking-wider text-white">
                      Your Shopping Bag
                    </h2>
                    <span className="text-[11px] font-mono text-neutral-400">
                      {cartCount} {cartCount === 1 ? 'item' : 'items'} selected
                    </span>
                  </div>
                </div>

                <button
                  onClick={closeMiniCart}
                  className="p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/5 transition-colors"
                  aria-label="Close bag drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Body: Items or Empty State */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  /* 4. Beautiful Empty Cart State */
                  <div className="py-20 text-center space-y-5">
                    <div className="relative w-20 h-20 mx-auto rounded-full bg-[#153D32]/40 border border-[#E9B949]/30 flex items-center justify-center">
                      <Sun className="w-10 h-10 text-[#E9B949] stroke-[1.5]" />
                      <div className="absolute inset-0 rounded-full blur-xl bg-[#E9B949]/10" />
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-lg font-light text-white font-sans">
                        Your bag is waiting.
                      </h3>
                      <p className="text-xs text-neutral-400 font-light max-w-xs mx-auto leading-relaxed">
                        Discover thoughtfully selected monocrystalline modules, smart inverters, and modular energy storage.
                      </p>
                    </div>

                    <button
                      onClick={handleContinueShopping}
                      className="px-6 py-3 rounded-lg bg-[#E9B949] hover:bg-[#DEAC3D] text-neutral-950 text-xs font-semibold tracking-wide uppercase transition-all shadow-lg shadow-[#E9B949]/20"
                    >
                      Explore Products
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <motion.div
                        layout
                        key={item.cartItemId}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 rounded-xl bg-[#141A16] border border-[#242E28] flex gap-3.5 items-start justify-between"
                      >
                        {/* Thumbnail */}
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-lg object-cover bg-neutral-900 border border-white/10 shrink-0"
                        />

                        {/* Info */}
                        <div className="flex-1 min-w-0 space-y-1">
                          <span className="text-[10px] font-mono text-[#E9B949] uppercase tracking-wider block">
                            {item.brand}
                          </span>
                          <h4 className="text-xs font-medium text-white truncate">
                            {item.name}
                          </h4>
                          <div className="text-[11px] font-mono text-neutral-400">
                            {item.configuredWattage} • {item.configuredVariant}
                          </div>

                          <div className="text-xs font-mono text-white pt-1">
                            ₹{item.priceINR.toLocaleString('en-IN')}
                          </div>

                          {/* Quantity Controls & Remove Action */}
                          <div className="flex items-center justify-between pt-2">
                            <div className="flex items-center border border-white/15 rounded-md bg-black/40 text-xs">
                              <button
                                onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                                className="px-2 py-1 text-neutral-300 hover:text-white transition-colors"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 font-mono text-xs font-medium text-white">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                                className="px-2 py-1 text-neutral-300 hover:text-white transition-colors"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              onClick={() => removeFromCart(item.cartItemId)}
                              className="text-neutral-400 hover:text-rose-400 text-[11px] flex items-center space-x-1 transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Drawer Bottom Footer with Subtotal & Actions */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-[#242E28] space-y-4 bg-[#0A0D0B]">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-mono uppercase text-neutral-400">
                      Subtotal
                    </span>
                    <span className="text-xl font-light text-white font-sans">
                      ₹{subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <p className="text-[10px] font-mono text-neutral-400 leading-tight">
                    * Final delivery estimates and applicable state subsidies calculated in bag checkout.
                  </p>

                  <div className="space-y-2 pt-1">
                    <button
                      onClick={handleViewCart}
                      className="w-full py-3.5 px-4 rounded-lg bg-[#E9B949] hover:bg-[#DEAC3D] text-neutral-950 text-xs font-semibold tracking-wide uppercase flex items-center justify-center space-x-2 shadow-lg shadow-[#E9B949]/20 transition-all"
                    >
                      <span>View Full Cart</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={handleContinueShopping}
                      className="w-full py-2.5 px-4 rounded-lg bg-transparent hover:bg-white/5 text-neutral-300 hover:text-white text-xs font-medium transition-colors"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              )}
            </motion.aside>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}
