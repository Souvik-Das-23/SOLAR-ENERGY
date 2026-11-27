import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Menu, X, ArrowUpRight } from 'lucide-react'
import { NAV_LINKS } from '../data/solarData'
import { useCart } from '../context/CartContext'

export default function Navbar({
  currentView = 'home',
  onNavigate
}) {
  const { cartCount, openMiniCart } = useCart()
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [hoveredLink, setHoveredLink] = useState(null)
  const [activeSection, setActiveSection] = useState('home')

  const isLightPage = currentView === 'product' || currentView === 'cart'

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }

      if (currentView === 'home') {
        const sections = ['home', 'categories', 'products', 'statement', 'solutions', 'impact', 'testimonials']
        const scrollPos = window.scrollY + 200
        for (const section of sections) {
          const el = document.getElementById(section)
          if (el) {
            const top = el.offsetTop
            const height = el.offsetHeight
            if (scrollPos >= top && scrollPos < top + height) {
              setActiveSection(section)
            }
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [currentView])

  const handleLinkClick = (e, link) => {
    if (link.name === 'Shop') {
      e.preventDefault()
      if (onNavigate) onNavigate('shop')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (link.name === 'Home') {
      e.preventDefault()
      if (onNavigate) onNavigate('home')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      // Solutions, About, Contact
      if (currentView !== 'home') {
        e.preventDefault()
        if (onNavigate) onNavigate('home')
        setTimeout(() => {
          const target = document.querySelector(link.href)
          if (target) target.scrollIntoView({ behavior: 'smooth' })
        }, 150)
      }
    }
    setMobileMenuOpen(false)
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    if (onNavigate) onNavigate('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const shouldBeIvory = isScrolled || isLightPage

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-luxury ${
          shouldBeIvory
            ? 'nav-scrolled-ivory py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand Logo & Sun Icon */}
          <a
            href="#home"
            onClick={handleLogoClick}
            className="group flex items-center space-x-3 focus:outline-none rounded-sm cursor-pointer"
          >
            <motion.div
              whileHover={{ rotate: 45, scale: 1.05 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`relative flex items-center justify-center w-8 h-8 rounded-full border transition-colors duration-500 ${
                shouldBeIvory
                  ? 'bg-forest-900/10 border-forest-900/25 group-hover:border-gold-500 group-hover:bg-gold-500/15'
                  : 'bg-amber-500/10 border-amber-500/30 group-hover:border-amber-400 group-hover:bg-amber-500/20'
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className={`w-4 h-4 transition-colors duration-500 ${
                  shouldBeIvory ? 'text-forest-900 group-hover:text-gold-600' : 'text-amber-400 group-hover:text-amber-300'
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="3.5" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
              <div
                className={`absolute inset-0 rounded-full blur-[6px] transition-opacity duration-300 ${
                  shouldBeIvory
                    ? 'bg-gold-500/20 opacity-0 group-hover:opacity-100'
                    : 'bg-amber-500/20 opacity-0 group-hover:opacity-100'
                }`}
              />
            </motion.div>

            <div className="flex flex-col">
              <span
                className={`font-sans text-[15px] font-semibold tracking-widest uppercase transition-colors duration-500 ${
                  shouldBeIvory
                    ? 'text-forest-950 group-hover:text-gold-600'
                    : 'text-white group-hover:text-amber-200'
                }`}
              >
                SOLAR ENERGY
              </span>
              <span
                className={`text-[9px] tracking-ultra font-mono uppercase -mt-1 hidden sm:block transition-colors duration-500 ${
                  shouldBeIvory ? 'text-forest-700/80' : 'text-neutral-400'
                }`}
              >
                Architectural Power
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links with Animated Underlines */}
          <nav
            onMouseLeave={() => setHoveredLink(null)}
            className="hidden md:flex items-center space-x-8 lg:space-x-10"
          >
            {NAV_LINKS.map((link) => {
              const isShop = link.name === 'Shop'
              const isHome = link.name === 'Home'
              const isCurrentActive =
                (currentView === 'shop' && isShop) ||
                (currentView === 'home' && isHome && activeSection === 'home') ||
                (currentView === 'home' && activeSection === link.name.toLowerCase())
              const isHovered = hoveredLink === link.name

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  onMouseEnter={() => setHoveredLink(link.name)}
                  className={`relative text-[13px] tracking-wider uppercase font-medium py-1 transition-colors duration-300 cursor-pointer ${
                    shouldBeIvory
                      ? isHovered || isCurrentActive ? 'text-forest-950 font-semibold' : 'text-forest-800/80 hover:text-forest-950'
                      : isHovered || isCurrentActive ? 'text-white font-semibold' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  <span>{link.name}</span>

                  {/* Animated Underline */}
                  {hoveredLink === link.name ? (
                    <motion.div
                      layoutId="navbar-underline"
                      className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full ${
                        shouldBeIvory ? 'bg-gold-500' : 'bg-amber-400'
                      }`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  ) : isCurrentActive && !hoveredLink ? (
                    <motion.div
                      className={`absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full opacity-60 ${
                        shouldBeIvory ? 'bg-forest-800' : 'bg-white/60'
                      }`}
                    />
                  ) : null}
                </a>
              )
            })}
          </nav>

          {/* Right Action Icons: Shopping Bag & Mobile Hamburger */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              onClick={openMiniCart}
              type="button"
              aria-label="View Shopping Bag"
              className={`relative p-2.5 rounded-full border transition-all duration-300 ${
                shouldBeIvory
                  ? 'text-forest-900 border-forest-900/15 hover:bg-forest-900/10 hover:border-forest-900/30'
                  : 'text-neutral-300 border-white/10 hover:text-white hover:bg-white/5 hover:border-white/20'
              }`}
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  className={`absolute -top-1 -right-1 w-4 h-4 text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm ${
                    shouldBeIvory
                      ? 'bg-gold-500 text-forest-950'
                      : 'bg-amber-500 text-black'
                  }`}
                >
                  {cartCount}
                </motion.span>
              )}
            </motion.button>

            {/* Mobile menu toggle */}
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              className={`md:hidden p-2 rounded-lg border transition-colors ${
                shouldBeIvory
                  ? 'text-forest-900 border-forest-900/15 hover:bg-forest-900/10'
                  : 'text-neutral-300 border-white/10 hover:text-white hover:bg-white/5'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#0A0B0D]/95 backdrop-blur-2xl md:hidden flex flex-col pt-24 px-8 pb-12 justify-between"
          >
            <div className="space-y-6 mt-4">
              <span className="text-[11px] font-mono tracking-widest text-amber-500/80 uppercase">
                Directory
              </span>
              <div className="flex flex-col space-y-3">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + idx * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    onClick={(e) => handleLinkClick(e, link)}
                    className="flex items-center justify-between text-2xl font-light tracking-wide text-neutral-100 hover:text-amber-400 transition-colors py-2 border-b border-white/5 group cursor-pointer"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </motion.a>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="pt-6 border-t border-white/10 space-y-2 text-xs text-neutral-400"
            >
              <p>Smarter solar solutions for a cleaner, brighter tomorrow.</p>
              <p className="font-mono text-[10px] text-neutral-500">
                © {new Date().getFullYear()} SOLAR ENERGY. All rights reserved to Anabhay Ventures.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
