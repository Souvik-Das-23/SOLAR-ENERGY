import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Trash2, ArrowRight, Sun, ShoppingBag, Plus, Minus } from 'lucide-react'
import { useCart } from '../../context/CartContext'

export default function MiniCartDrawer({ onNavigateCart, onNavigateShop, onNavigateCheckout }) {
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

  const handleCheckout = () => {
    closeMiniCart()
    if (onNavigateCheckout) {
      onNavigateCheckout()
    } else if (onNavigateCart) {
      onNavigateCart()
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
            className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-screen max-w-md bg-[#FFFFFF] border-l border-[#E8EBE7] flex flex-col justify-between shadow-2xl text-[#252A27]"
            >
              {/* Drawer Top Header */}
              <div className="p-6 border-b border-[#E8EBE7] bg-[#F8F9F6] flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-[#245B45]/10 border border-[#245B45]/20 flex items-center justify-center">
                    <Sun className="w-5 h-5 text-[#245B45]" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-[#252A27]">
                      Your Shopping Bag
                    </h2>
                    <span className="text-xs font-mono text-[#737A74]">
                      {cartCount} {cartCount === 1 ? 'item' : 'items'} selected
                    </span>
                  </div>
                </div>

                <button
                  onClick={closeMiniCart}
                  className="p-2 rounded-full text-[#737A74] hover:text-[#252A27] hover:bg-[#E8EBE7] transition-colors"
                  aria-label="Close bag drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Body: Items or Empty State */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="py-20 text-center space-y-5">
                    <div className="relative w-20 h-20 mx-auto rounded-full bg-[#F8F9F6] border border-[#E8EBE7] flex items-center justify-center">
                      <Sun className="w-10 h-10 text-[#E8B94B]" />
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-lg font-semibold text-[#252A27]">
                        Your bag is waiting.
                      </h3>
                      <p className="text-xs text-[#737A74] font-normal max-w-xs mx-auto leading-relaxed">
                        Discover certified solar panels, smart inverters, and modular energy storage for your home.
                      </p>
                    </div>

                    <button
                      onClick={handleContinueShopping}
                      className="px-6 py-3 rounded-lg bg-[#245B45] hover:bg-[#1e4d3a] text-white text-xs font-semibold tracking-wide uppercase transition-all shadow-sm"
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
                        className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E8EBE7] shadow-sm flex gap-3.5 items-start justify-between hover:border-[#245B45]/40 transition-colors"
                      >
                        {/* Thumbnail */}
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-lg object-contain bg-[#F8F9F6] border border-[#E8EBE7] p-1 shrink-0"
                        />

                        {/* Info */}
                        <div className="flex-1 min-w-0 space-y-1">
                          <span className="text-[10px] font-mono font-semibold text-[#245B45] uppercase tracking-wider block">
                            {item.brand}
                          </span>
                          <h4 className="text-xs font-semibold text-[#252A27] truncate">
                            {item.name}
                          </h4>
                          <div className="text-[11px] font-mono text-[#737A74]">
                            {item.configuredWattage} • {item.configuredVariant}
                          </div>

                          <div className="text-xs font-bold text-[#252A27] pt-1">
                            ₹{item.priceINR.toLocaleString('en-IN')}
                          </div>

                          {/* Quantity Controls & Remove Action */}
                          <div className="flex items-center justify-between pt-2">
                            <div className="flex items-center border border-[#E8EBE7] rounded-md bg-[#F8F9F6] text-xs">
                              <button
                                onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                                className="px-2 py-1 text-[#737A74] hover:text-[#252A27] transition-colors"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 font-mono text-xs font-bold text-[#252A27]">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                                className="px-2 py-1 text-[#737A74] hover:text-[#252A27] transition-colors"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              onClick={() => removeFromCart(item.cartItemId)}
                              className="text-[#737A74] hover:text-rose-600 text-[11px] flex items-center space-x-1 transition-colors"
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
                <div className="p-6 border-t border-[#E8EBE7] space-y-4 bg-[#F8F9F6]">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-mono uppercase text-[#737A74] font-medium">
                      Subtotal
                    </span>
                    <span className="text-xl font-bold text-[#252A27]">
                      ₹{subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <p className="text-[11px] text-[#737A74] leading-tight">
                    * Subsidies under PM Surya Ghar and net-metering dispatch applied upon checkout.
                  </p>

                  <div className="space-y-2 pt-1">
                    <button
                      onClick={handleCheckout}
                      className="w-full py-3.5 px-4 rounded-lg bg-[#245B45] hover:bg-[#1e4d3a] text-white text-xs font-semibold tracking-wide uppercase flex items-center justify-center space-x-2 shadow-sm transition-all"
                    >
                      <span>Proceed to Checkout</span>
                      <ArrowRight className="w-4 h-4 text-[#E8B94B]" />
                    </button>

                    <button
                      onClick={handleViewCart}
                      className="w-full py-2.5 px-4 rounded-lg bg-white border border-[#E8EBE7] hover:bg-[#F8F9F6] text-[#252A27] text-xs font-medium transition-colors"
                    >
                      View Shopping Bag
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
