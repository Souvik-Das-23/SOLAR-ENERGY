import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Menu, X, ArrowUpRight, Search, Phone, ShieldCheck, Sun, User } from 'lucide-react'
import { NAV_LINKS } from '../data/solarData'
import { useCart } from '../context/CartContext'

export default function Navbar({
  currentView = 'home',
  onNavigate,
  onSelectCategory
}) {
  const { cartCount, openMiniCart } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (e, link) => {
    e.preventDefault()
    setMobileMenuOpen(false)

    if (link.name === 'Home') {
      if (onNavigate) onNavigate('home')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (link.name === 'Shop All') {
      if (onNavigate) onNavigate('shop')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (link.category) {
      if (onSelectCategory) {
        onSelectCategory(link.category)
      } else if (onNavigate) {
        onNavigate('shop')
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (link.name === 'Contact') {
      if (currentView !== 'home') {
        if (onNavigate) onNavigate('home')
        setTimeout(() => {
          const el = document.getElementById('contact') || document.getElementById('footer')
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }, 150)
      } else {
        const el = document.getElementById('contact') || document.getElementById('footer')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    if (onNavigate) onNavigate('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {/* Top Notification Bar for Real Retail Feel */}
      <div className="bg-[#245B45] text-[#FFFFFF] text-[11px] font-medium py-1.5 px-4 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="bg-[#E8B94B] text-[#252A27] px-2 py-0.5 rounded font-mono font-bold text-[10px]">
              PM SURYA GHAR
            </span>
            <span>Up to ₹78,000 Direct Govt Subsidy on Rooftop Solar Installations • ALMM & BIS Certified</span>
          </div>
          <div className="flex items-center space-x-4 text-xs">
            <span className="flex items-center gap-1 opacity-90">
              <Phone className="w-3 h-3 text-[#E8B94B]" />
              <span>National Toll-Free: 1800-209-7652</span>
            </span>
            <span className="opacity-75">|</span>
            <span className="opacity-90">Free Transit Delivery Across India</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Light Navigation */}
      <header
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#FFFFFF] border-b border-[#E8EBE7] ${
          isScrolled ? 'shadow-sm py-3.5' : 'py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo with Solar Sun Emblem */}
          <a
            href="#home"
            onClick={handleLogoClick}
            className="flex items-center space-x-2.5 focus:outline-none cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-lg bg-[#245B45] text-[#FFFFFF] flex items-center justify-center shadow-sm group-hover:bg-[#1D4A38] transition-colors">
              <Sun className="w-5 h-5 text-[#E8B94B] stroke-[2.2]" />
            </div>

            <div className="flex flex-col">
              <span className="font-sans text-base sm:text-lg font-bold tracking-tight text-[#245B45] uppercase flex items-center gap-1">
                SOLAR ENERGY
              </span>
              <span className="text-[9px] tracking-wider text-[#737A74] font-mono -mt-1 hidden sm:block">
                Retail Solar Equipment Store
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7">
            {NAV_LINKS.map((link) => {
              const isShopAll = link.name === 'Shop All'
              const isHome = link.name === 'Home'
              const isCurrentActive =
                (currentView === 'shop' && isShopAll) ||
                (currentView === 'home' && isHome)

              return (
                <a
                  key={link.name}
                  href={`#${link.href}`}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`text-xs uppercase tracking-wider font-semibold py-1 transition-colors relative ${
                    isCurrentActive
                      ? 'text-[#245B45]'
                      : 'text-[#252A27] hover:text-[#245B45]'
                  }`}
                >
                  <span>{link.name}</span>
                  {isCurrentActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#245B45] rounded-full" />
                  )}
                </a>
              )
            })}
          </nav>

          {/* Right Action Icons: Search Trigger, Shopping Bag & Mobile Hamburger */}
          <div className="flex items-center space-x-2.5 sm:space-x-3.5">
            {/* Quick Search Shortcut to Shop */}
            <button
              onClick={() => {
                if (onNavigate) onNavigate('shop')
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="p-2 rounded-lg text-[#737A74] hover:text-[#245B45] hover:bg-[#F8F9F6] border border-transparent hover:border-[#E8EBE7] transition-all hidden sm:flex items-center gap-1.5 text-xs"
              title="Search solar products"
            >
              <Search className="w-4 h-4" />
              <span className="text-[11px] font-mono hidden md:inline">Search Catalog</span>
            </button>

            {/* Customer Account Dashboard Button */}
            <button
              onClick={() => {
                if (onNavigate) onNavigate('account')
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="p-2 rounded-lg text-[#737A74] hover:text-[#245B45] hover:bg-[#F8F9F6] border border-transparent hover:border-[#E8EBE7] transition-all hidden sm:flex items-center gap-1.5 text-xs"
              title="Customer Account & Solar Orders"
            >
              <User className="w-4 h-4" />
              <span className="text-[11px] font-mono hidden md:inline">Account</span>
            </button>

            {/* Shopping Bag with Cart Count */}
            <button
              onClick={openMiniCart}
              type="button"
              aria-label="View Shopping Cart"
              className="relative p-2.5 rounded-lg border border-[#E8EBE7] bg-[#F8F9F6] hover:bg-[#EBF2EE] hover:border-[#D4E3DA] text-[#245B45] transition-all flex items-center gap-1.5"
            >
              <ShoppingBag className="w-4 h-4 stroke-[2]" />
              <span className="text-xs font-semibold font-mono hidden sm:inline">Bag</span>
              {cartCount > 0 && (
                <span className="w-5 h-5 bg-[#245B45] text-white text-[10px] font-bold rounded-full flex items-center justify-center font-mono">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              className="lg:hidden p-2 rounded-lg border border-[#E8EBE7] text-[#252A27] hover:bg-[#F8F9F6] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Down Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#FFFFFF] border-b border-[#E8EBE7] shadow-lg overflow-hidden fixed top-[60px] left-0 right-0 z-40"
          >
            <div className="p-6 space-y-4">
              <div className="flex flex-col space-y-1 divide-y divide-[#E8EBE7]">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={`#${link.href}`}
                    onClick={(e) => handleLinkClick(e, link)}
                    className="py-3 flex items-center justify-between text-sm font-semibold text-[#252A27] hover:text-[#245B45] transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#737A74]" />
                  </a>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E8EBE7] text-xs text-[#737A74] space-y-1">
                <p className="font-semibold text-[#245B45]">National Solar Equipment Delivery</p>
                <p>Support: 1800-209-7652 • concierge@solarenergy.in</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
