import React from 'react'
import { Sun, Phone, Mail, MapPin, ArrowUp, ShieldCheck, Truck, Award } from 'lucide-react'

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNav = (view) => {
    if (onNavigate) {
      onNavigate(view)
    } else {
      window.location.hash = view
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer id="footer" className="bg-[#FFFFFF] text-[#252A27] border-t border-[#E8EBE7] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-[#E8EBE7]">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#245B45] text-white flex items-center justify-center">
                <Sun className="w-5 h-5 text-[#E8B94B]" />
              </div>
              <span className="font-bold text-lg tracking-tight text-[#245B45] uppercase">
                SOLAR ENERGY
              </span>
            </div>

            <p className="text-xs text-[#737A74] leading-relaxed max-w-sm">
              India's premier retail e-commerce destination for Tier-1 solar panels, smart inverters, lithium battery banks, and complete turnkey rooftop kits.
            </p>

            <div className="space-y-2 pt-2 text-xs text-[#252A27]">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#245B45] shrink-0 mt-0.5" />
                <span>Experience Center: 44 Horizon Boulevard, Embassy Golf Links, Indiranagar, Bengaluru 560071</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-[#245B45] shrink-0" />
                <span className="font-mono font-medium">1800-209-7652 (Toll Free, Mon-Sat)</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-[#245B45] shrink-0" />
                <span className="font-mono">support@solarenergy.in</span>
              </div>
            </div>
          </div>

          {/* Shop Hardware Links (2 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-[#245B45] font-bold block">
              Solar Equipment
            </span>
            <ul className="space-y-2 text-xs text-[#737A74]">
              <li>
                <button onClick={() => handleNav('shop')} className="hover:text-[#245B45] transition-colors">
                  Shop All Products
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('shop')} className="hover:text-[#245B45] transition-colors">
                  Mono PERC Solar Panels
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('shop')} className="hover:text-[#245B45] transition-colors">
                  N-Type TOPCon & Bifacial Panels
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('shop')} className="hover:text-[#245B45] transition-colors">
                  Hybrid MPPT Solar Inverters
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('shop')} className="hover:text-[#245B45] transition-colors">
                  Lithium LiFePO4 Battery Banks
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('shop')} className="hover:text-[#245B45] transition-colors">
                  Complete Turnkey Solar Kits
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Support & Schemes (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-[#245B45] font-bold block">
              Govt Subsidy & Help
            </span>
            <ul className="space-y-2 text-xs text-[#737A74]">
              <li>
                <span className="text-[#245B45] font-medium">PM Surya Ghar Yojana</span>
              </li>
              <li>
                <span>ALMM Listed Models</span>
              </li>
              <li>
                <span>State DISCOM Net Metering</span>
              </li>
              <li>
                <span>25-30 Year Warranty Claim</span>
              </li>
              <li>
                <span>Pan-India Transit Insurance</span>
              </li>
              <li>
                <span>Order Tracking</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Bulletin (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-[#245B45] font-bold block">
              Solar Price Updates
            </span>
            <p className="text-xs text-[#737A74] leading-relaxed">
              Subscribe to weekly price drops, DISCOM subsidy policy updates, and new high-efficiency panel launches.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to solar equipment price updates!') }} className="space-y-2">
              <input
                type="email"
                placeholder="Enter your email address"
                required
                className="w-full bg-[#F8F9F6] border border-[#E8EBE7] rounded-lg px-3 py-2 text-xs text-[#252A27] focus:outline-none focus:border-[#245B45]"
              />
              <button
                type="submit"
                className="w-full py-2 px-3 rounded-lg bg-[#245B45] hover:bg-[#1D4A38] text-white text-xs font-semibold tracking-wide transition-colors"
              >
                Get Equipment Updates
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar with Mandatory Anabhay Ventures Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-[#737A74] gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-medium text-[#252A27]">
              © {new Date().getFullYear()} SOLAR ENERGY. All rights reserved to Anabhay Ventures.
            </span>
            <span className="hidden sm:inline">•</span>
            <span>Privacy Policy</span>
            <span>Terms of Sale</span>
            <span>BIS Certified</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 text-xs text-[#245B45] hover:text-[#1D4A38] font-medium"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  )
}
