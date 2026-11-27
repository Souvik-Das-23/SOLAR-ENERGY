import React from 'react'
import { ArrowUp, Mail, Phone, MapPin, Globe, Linkedin, Instagram, Twitter, Youtube } from 'lucide-react'
import { NAV_LINKS } from '../data/solarData'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer id="footer" className="bg-[#07080A] text-neutral-400 border-t border-white/10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/[0.08]">
          
          {/* Brand Info & Mission (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/30">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-amber-400"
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
              </div>
              <span className="font-sans text-base font-semibold tracking-widest text-white uppercase">
                SOLAR ENERGY
              </span>
            </div>

            <p className="text-sm text-neutral-300 font-light leading-relaxed max-w-sm">
              Smarter solar solutions for a cleaner, brighter tomorrow. Engineered for architectural precision, thermal longevity, and effortless grid resilience.
            </p>

            {/* Newsletter Input for Phase 01 */}
            <div className="space-y-2 pt-2">
              <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400">
                Solar Architecture Journal
              </span>
              <form onSubmit={(e) => e.preventDefault()} className="flex max-w-md">
                <input
                  type="email"
                  placeholder="Enter your architectural office email"
                  className="w-full bg-[#12151B] border border-white/10 rounded-l px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400 transition-colors"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-amber-400 text-black hover:bg-amber-300 font-medium text-xs rounded-r transition-colors"
                >
                  Join
                </button>
              </form>
            </div>
          </div>

          {/* Quick Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-xs font-mono tracking-widest uppercase text-white font-medium block">
              Navigation
            </span>
            <ul className="space-y-2.5 text-xs">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-amber-300 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a href="#categories" className="hover:text-amber-300 transition-colors">
                  Product Catalog
                </a>
              </li>
              <li>
                <a href="#impact" className="hover:text-amber-300 transition-colors">
                  Impact Metrics
                </a>
              </li>
            </ul>
          </div>

          {/* Solutions & Resources (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-xs font-mono tracking-widest uppercase text-white font-medium block">
              Hardware
            </span>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#products" className="hover:text-amber-300 transition-colors">
                  Monocrystalline Panels
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-amber-300 transition-colors">
                  Hybrid Inverters
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-amber-300 transition-colors">
                  LiFePO4 Storage
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-amber-300 transition-colors">
                  Turnkey Solar Kits
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-amber-300 transition-colors">
                  Architectural Guide
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-xs font-mono tracking-widest uppercase text-white font-medium block">
              Contact & Experience
            </span>
            <div className="space-y-3 text-xs">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Experience Center: 44 Horizon Boulevard, Embassy Golf Links, Indiranagar, Bengaluru, KA 560071
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="tel:+918000492000" className="hover:text-white transition-colors">
                  +91 (080) 4920 8000
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="mailto:concierge@solarenergy.in" className="hover:text-white transition-colors">
                  concierge@solarenergy.in
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-3 flex items-center space-x-3">
              <a
                href="#footer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/50 flex items-center justify-center text-neutral-300 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#footer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/50 flex items-center justify-center text-neutral-300 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#footer"
                aria-label="Twitter"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/50 flex items-center justify-center text-neutral-300 hover:text-white transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#footer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/50 flex items-center justify-center text-neutral-300 hover:text-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <span>© {new Date().getFullYear()} SOLAR ENERGY. All rights reserved to Anabhay Ventures.</span>
            <span className="hidden md:inline">•</span>
            <span className="hover:text-neutral-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-neutral-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-neutral-300 cursor-pointer">30-Year Performance Warranty</span>
          </div>

          <button
            onClick={scrollToTop}
            type="button"
            className="flex items-center space-x-2 text-neutral-400 hover:text-amber-400 transition-colors"
          >
            <span className="text-[11px] font-mono tracking-widest uppercase">Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
