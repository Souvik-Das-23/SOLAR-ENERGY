import React, { useState, useEffect } from 'react'
import { CartProvider, useCart } from './context/CartContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PopularBrands from './components/PopularBrands'
import ProductCategories from './components/ProductCategories'
import FeaturedProducts from './components/FeaturedProducts'
import SpecialOffersBanner from './components/SpecialOffersBanner'
import RealInstallationGallery from './components/RealInstallationGallery'
import WhyShopWithUs from './components/WhyShopWithUs'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import MiniCartDrawer from './components/cart/MiniCartDrawer'
import CartPage from './components/cart/CartPage'
import ShopLanding from './components/shop/ShopLanding'
import ProductDetailsPage from './components/product/ProductDetailsPage'
import CheckoutPage from './components/checkout/CheckoutPage'
import OrderConfirmationPage from './components/checkout/OrderConfirmationPage'
import AccountPage from './components/account/AccountPage'

function AppContent() {
  const { addToCart } = useCart()

  const getInitialRoute = () => {
    const hash = window.location.hash
    if (hash === '#cart') return { view: 'cart', productId: 'tata-545w-mono', category: 'All' }
    if (hash === '#checkout') return { view: 'checkout', productId: 'tata-545w-mono', category: 'All' }
    if (hash === '#confirmation') return { view: 'confirmation', productId: 'tata-545w-mono', category: 'All' }
    if (hash === '#account') return { view: 'account', productId: 'tata-545w-mono', category: 'All' }
    if (hash.startsWith('#product/')) {
      const id = hash.replace('#product/', '')
      return { view: 'product', productId: id, category: 'All' }
    }
    if (hash.startsWith('#shop')) {
      const params = new URLSearchParams(hash.split('?')[1] || '')
      const cat = params.get('category') || 'All'
      return { view: 'shop', productId: 'tata-545w-mono', category: cat }
    }
    return { view: 'home', productId: 'tata-545w-mono', category: 'All' }
  }

  const initial = getInitialRoute()
  const [currentView, setCurrentView] = useState(initial.view)
  const [selectedProductId, setSelectedProductId] = useState(initial.productId)
  const [selectedCategory, setSelectedCategory] = useState(initial.category)
  const [lastOrderDetails, setLastOrderDetails] = useState(null)

  // Listen to hash changes for smooth navigation across browser history
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash === '#cart') {
        setCurrentView('cart')
      } else if (hash === '#checkout') {
        setCurrentView('checkout')
      } else if (hash === '#confirmation') {
        setCurrentView('confirmation')
      } else if (hash === '#account') {
        setCurrentView('account')
      } else if (hash.startsWith('#product/')) {
        const id = hash.replace('#product/', '')
        setSelectedProductId(id)
        setCurrentView('product')
      } else if (hash.startsWith('#shop')) {
        const params = new URLSearchParams(hash.split('?')[1] || '')
        const cat = params.get('category') || 'All'
        setSelectedCategory(cat)
        setCurrentView('shop')
      } else if (hash === '#home' || hash === '') {
        setCurrentView('home')
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const handleNavigate = (view, extraParams = {}) => {
    setCurrentView(view)
    if (view === 'shop') {
      const cat = extraParams.category || 'All'
      setSelectedCategory(cat)
      window.location.hash = cat !== 'All' ? `shop?category=${encodeURIComponent(cat)}` : 'shop'
    } else {
      window.location.hash = view
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectProduct = (productId) => {
    setSelectedProductId(productId)
    setCurrentView('product')
    window.location.hash = `product/${productId}`
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectCategory = (category) => {
    setSelectedCategory(category)
    setCurrentView('shop')
    window.location.hash = `shop?category=${encodeURIComponent(category)}`
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleOrderPlaced = (orderDetails) => {
    setLastOrderDetails(orderDetails)
    setCurrentView('confirmation')
    window.location.hash = 'confirmation'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#252A27] font-sans antialiased selection:bg-[#245B45]/15 selection:text-[#245B45]">
      {/* Light Theme Sticky Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        onSelectCategory={handleSelectCategory}
      />

      <main>
        {currentView === 'cart' ? (
          <CartPage
            onNavigateHome={() => handleNavigate('home')}
            onNavigateShop={() => handleNavigate('shop')}
            onNavigateCheckout={() => handleNavigate('checkout')}
          />
        ) : currentView === 'checkout' ? (
          <CheckoutPage
            onNavigateHome={() => handleNavigate('home')}
            onNavigateShop={() => handleNavigate('shop')}
            onOrderPlaced={handleOrderPlaced}
          />
        ) : currentView === 'confirmation' ? (
          <OrderConfirmationPage
            orderDetails={lastOrderDetails}
            onNavigateHome={() => handleNavigate('home')}
            onNavigateShop={() => handleNavigate('shop')}
          />
        ) : currentView === 'account' ? (
          <AccountPage
            onNavigateHome={() => handleNavigate('home')}
            onNavigateShop={() => handleNavigate('shop')}
          />
        ) : currentView === 'product' ? (
          <ProductDetailsPage
            productId={selectedProductId}
            onNavigateHome={() => handleNavigate('home')}
            onNavigateShop={() => handleNavigate('shop')}
            onSelectProduct={handleSelectProduct}
            onAddToCart={addToCart}
          />
        ) : currentView === 'shop' ? (
          <ShopLanding
            initialCategory={selectedCategory}
            onNavigateHome={() => handleNavigate('home')}
            onAddToCart={addToCart}
            onSelectProduct={handleSelectProduct}
          />
        ) : (
          /* Real Indian Solar Panel Retail Homepage (Clean Light Theme) */
          <>
            {/* 1. Hero Section */}
            <Hero
              onNavigateShop={() => handleNavigate('shop')}
              onExploreProducts={() => handleNavigate('shop')}
            />

            {/* 2. Popular Brands Showcase */}
            <PopularBrands onSelectBrand={(brand) => handleNavigate('shop', { brand })} />

            {/* 3. Featured Product Categories */}
            <ProductCategories onSelectCategory={handleSelectCategory} />

            {/* 4. Best-Selling Products (4-Column Grid) */}
            <FeaturedProducts
              onAddToCart={addToCart}
              onSelectProduct={handleSelectProduct}
              onViewAll={() => handleNavigate('shop')}
            />

            {/* 5. Special Offers / PM Surya Ghar Subsidy Banner */}
            <SpecialOffersBanner onExplore={() => handleNavigate('shop', { category: 'Solar Kits' })} />

            {/* 6. Real Solar Installation Photography */}
            <RealInstallationGallery onConsultClick={() => handleNavigate('shop')} />

            {/* 7. Why Shop With Us Pillars */}
            <WhyShopWithUs />

            {/* 8. Verified Customer Reviews */}
            <Testimonials />
          </>
        )}
      </main>

      {/* Shared Light Theme Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Mini Cart Drawer */}
      <MiniCartDrawer
        onNavigateCart={() => handleNavigate('cart')}
        onNavigateShop={() => handleNavigate('shop')}
        onNavigateCheckout={() => handleNavigate('checkout')}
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
