import React, { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

const STORAGE_KEY = 'solar_energy_cart_v1'

const DEFAULT_SAMPLE_ITEM = {
  cartItemId: 'tata-545w-mono-545W-Standard Obsidian Frame',
  id: 'tata-545w-mono',
  brand: 'Tata Power Solar',
  name: 'TP Solar DuraCell 545W Mono PERC',
  category: 'Solar Panels',
  priceINR: 19499,
  originalPriceINR: 23999,
  image: 'https://images.pexels.com/photos/4254130/pexels-photo-4254130.jpeg?auto=compress&cs=tinysrgb&w=800',
  specs: '545W Mono PERC Half-Cut | 21.4% Efficiency',
  configuredWattage: '545W',
  configuredVariant: 'Standard Obsidian Frame',
  quantity: 1
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed
        }
      }
    } catch (e) {
      console.warn('Could not read cart from localStorage', e)
    }
    return [DEFAULT_SAMPLE_ITEM]
  })

  const [isMiniCartOpen, setIsMiniCartOpen] = useState(false)
  const [promoCode, setPromoCode] = useState('')
  const [appliedPromo, setAppliedPromo] = useState(null) // { code: 'SOLAR5', discountPercent: 5 }
  const [promoError, setPromoError] = useState('')

  // Persist cart changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    } catch (e) {
      console.warn('Could not save cart to localStorage', e)
    }
  }, [cart])

  // Add item to cart
  const addToCart = (product, quantity = 1, options = {}) => {
    const wattage = options.configuredWattage || product.configuredWattage || product.wattage || 'Standard'
    const variant = options.configuredVariant || product.configuredVariant || 'Standard Finish'
    const cartItemId = `${product.id}-${wattage}-${variant}`

    const validQty = Math.max(1, parseInt(quantity, 10) || 1)

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.cartItemId === cartItemId)
      if (existingIndex > -1) {
        const updated = [...prevCart]
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + validQty
        }
        return updated
      } else {
        const newItem = {
          cartItemId,
          id: product.id,
          brand: product.brand || 'SOLAR ENERGY',
          name: product.name,
          category: product.category || 'Solar Hardware',
          priceINR: product.priceINR || 0,
          originalPriceINR: product.originalPriceINR || product.priceINR || 0,
          image: product.image,
          specs: product.specs || `${wattage} • ${variant}`,
          configuredWattage: wattage,
          configuredVariant: variant,
          quantity: validQty
        }
        return [...prevCart, newItem]
      }
    })

    // Open the mini cart drawer automatically to give visual feedback
    setIsMiniCartOpen(true)
  }

  // Update item quantity safely
  const updateQuantity = (cartItemId, newQty) => {
    const validQty = Math.max(1, parseInt(newQty, 10) || 1)
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity: validQty } : item
      )
    )
  }

  // Remove item
  const removeFromCart = (cartItemId) => {
    setCart((prevCart) => prevCart.filter((item) => item.cartItemId !== cartItemId))
  }

  // Clear entire cart
  const clearCart = () => {
    setCart([])
  }

  // Promo code validation
  const applyPromoCode = (code) => {
    setPromoError('')
    const trimmed = (code || '').trim().toUpperCase()
    if (!trimmed) {
      setPromoError('Please enter a coupon code')
      return false
    }

    if (trimmed === 'SOLAR5' || trimmed === 'CLEAN5') {
      setAppliedPromo({ code: trimmed, discountPercent: 5, label: '5% Clean Energy Grant' })
      return true
    } else if (trimmed === 'ARCHITECT10' || trimmed === 'SOLAR10') {
      setAppliedPromo({ code: trimmed, discountPercent: 10, label: '10% Architecture Office Allowance' })
      return true
    } else {
      setPromoError('Invalid code. Try "SOLAR5" or "SOLAR10"')
      return false
    }
  }

  const removePromoCode = () => {
    setAppliedPromo(null)
    setPromoCode('')
    setPromoError('')
  }

  // Dynamic calculations
  const subtotal = cart.reduce((acc, item) => acc + (item.priceINR || 0) * (item.quantity || 1), 0)
  const originalTotal = cart.reduce((acc, item) => acc + (item.originalPriceINR || item.priceINR || 0) * (item.quantity || 1), 0)
  const catalogDiscount = Math.max(0, originalTotal - subtotal)
  
  const promoDiscount = appliedPromo
    ? Math.round((subtotal * appliedPromo.discountPercent) / 100)
    : 0

  const totalDiscount = catalogDiscount + promoDiscount
  const estimatedDelivery = 0 // Free priority pan-India transit
  const totalAmount = Math.max(0, subtotal - promoDiscount)

  const cartCount = cart.reduce((acc, item) => acc + (item.quantity || 1), 0)

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        subtotal,
        originalTotal,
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
        removePromoCode,
        isMiniCartOpen,
        openMiniCart: () => setIsMiniCartOpen(true),
        closeMiniCart: () => setIsMiniCartOpen(false)
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
