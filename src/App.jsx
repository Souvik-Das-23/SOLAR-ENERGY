import React, { useState, useEffect } from 'react'
import { CartProvider, useCart } from './context/CartContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductCategories from './components/ProductCategories'
import FeaturedProducts from './components/FeaturedProducts'
import BrandStatement from './components/BrandStatement'
import SolarSolutions from './components/SolarSolutions'
import ImpactStatistics from './components/ImpactStatistics'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import MiniCartDrawer from './components/cart/MiniCartDrawer'
import CartPage from './components/cart/CartPage'
import ShopLanding from './components/shop/ShopLanding'
import ProductDetailsPage from './components/product/ProductDetailsPage'

function AppContent() {
  const { addToCart, openMiniCart } = useCart()

  const getInitialRoute = () => {
    const hash = window.location.hash
    if (hash === '#cart') {
      return { view: 'cart', productId: 'tata-545w-mono' }
    }
    if (hash.startsWith('#product/')) {
      const id = hash.replace('#product/', '')
      return { view: 'product', productId: id }
    }
    if (hash === '#shop') {
      return { view: 'shop', productId: 'tata-545w-mono' }
    }
    return { view: 'home', productId: 'tata-545w-mono' }
  }

  const initial = getInitialRoute()
  const [currentView, setCurrentView] = useState(initial.view)
  const [selectedProductId, setSelectedProductId] = useState(initial.productId)

  // Listen to hash changes for smooth navigation across browser history
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash === '#cart') {
        setCurrentView('cart')
      } else if (hash.startsWith('#product/')) {
        const id = hash.replace('#product/', '')
        setSelectedProductId(id)
        setCurrentView('product')
      } else if (hash === '#shop') {
        setCurrentView('shop')
      } else if (hash === '#home' || hash === '') {
        setCurrentView('home')
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const handleNavigate = (view) => {
    setCurrentView(view)
    window.location.hash = view
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectProduct = (productId) => {
    setSelectedProductId(productId)
    setCurrentView('product')
    window.location.hash = `product/${productId}`
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectCategory = (category) => {
    setCurrentView('shop')
    window.location.hash = 'shop'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-[#F8F9FA] relative selection:bg-amber-500/20 selection:text-amber-300">
      {/* Sticky Transparent-to-Warm-Ivory Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
      />

      <main>
        {currentView === 'cart' ? (
          /* Complete Phase 05 Shopping Cart Page Experience */
          <CartPage
            onNavigateHome={() => handleNavigate('home')}
            onNavigateShop={() => handleNavigate('shop')}
          />
        ) : currentView === 'product' ? (
          /* Preserved Phase 04 Product Details Page Experience */
          <ProductDetailsPage
            productId={selectedProductId}
            onNavigateHome={() => handleNavigate('home')}
            onNavigateShop={() => handleNavigate('shop')}
            onSelectProduct={handleSelectProduct}
            onAddToCart={addToCart}
          />
        ) : currentView === 'shop' ? (
          /* Preserved Phase 03 Shop Landing Page Experience */
          <ShopLanding
            onNavigateHome={() => handleNavigate('home')}
            onAddToCart={addToCart}
            onSelectProduct={handleSelectProduct}
          />
        ) : (
          /* Preserved Phase 01 & Phase 02 Homepage Experience */
          <>
            {/* 1. Hero Section */}
            <Hero />

            {/* 2. Product Categories */}
            <ProductCategories onSelectCategory={handleSelectCategory} />

            {/* 3. Featured Products */}
            <FeaturedProducts onAddToCart={addToCart} />

            {/* 4. Brand Statement */}
            <BrandStatement />

            {/* 5. Solar Solutions */}
            <SolarSolutions />

            {/* 6. Impact Statistics */}
            <ImpactStatistics />

            {/* 7. Testimonials */}
            <Testimonials />
          </>
        )}
      </main>

      {/* Shared Luxury Footer */}
      <Footer />

      {/* Phase 05 Mini Cart Drawer */}
      <MiniCartDrawer
        onNavigateCart={() => handleNavigate('cart')}
        onNavigateShop={() => handleNavigate('shop')}
      />
    </div>
  )
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  )
}
