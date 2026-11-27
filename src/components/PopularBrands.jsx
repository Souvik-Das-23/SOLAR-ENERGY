import React from 'react'
import { POPULAR_BRANDS } from '../data/solarData'

export default function PopularBrands({ onSelectBrand }) {
  return (
    <section className="py-14 bg-[#FFFFFF] border-b border-[#E8EBE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#245B45] font-bold">
              Authorized Distribution
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#252A27]">
              Popular Solar Brands
            </h2>
          </div>
          <span className="text-xs text-[#737A74]">
            Direct sourcing from India's Tier-1 solar manufacturers
          </span>
        </div>

        {/* Brand Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {POPULAR_BRANDS.map((b) => (
            <div
              key={b.name}
              onClick={() => onSelectBrand && onSelectBrand(b.name)}
              className="p-4 rounded-xl bg-[#F8F9F6] border border-[#E8EBE7] hover:border-[#245B45] text-center cursor-pointer transition-all duration-200 hover:shadow-xs group"
            >
              <div className="w-8 h-8 rounded-full bg-[#EBF2EE] text-[#245B45] font-bold font-mono text-xs flex items-center justify-center mx-auto mb-2 group-hover:bg-[#245B45] group-hover:text-white transition-colors">
                {b.name.charAt(0)}
              </div>
              <h3 className="text-xs font-bold text-[#252A27] group-hover:text-[#245B45] transition-colors truncate">
                {b.name}
              </h3>
              <p className="text-[10px] text-[#737A74] mt-0.5 truncate">
                {b.specialty}
              </p>
              <span className="inline-block mt-2 px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E8EBE7] text-[9px] font-mono text-[#245B45] font-medium">
                {b.badge}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
