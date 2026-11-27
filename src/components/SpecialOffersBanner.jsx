import React from 'react'
import { ArrowRight, Tag, ShieldCheck, Zap } from 'lucide-react'

export default function SpecialOffersBanner({ onNavigateShop }) {
  return (
    <section className="py-12 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#EBF2EE] border border-[#D4E3DA] p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xs">
          
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#245B45] text-white text-[10px] font-mono uppercase font-bold">
              <Tag className="w-3 h-3 text-[#E8B94B]" />
              <span>National Clean Energy Subsidy</span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#252A27] tracking-tight">
              Claim Up to <span className="text-[#245B45]">₹78,000 Direct Subsidy</span> with PM Surya Ghar
            </h2>
            
            <p className="text-xs sm:text-sm text-[#737A74] leading-relaxed">
              Order DCR-compliant solar panels and turnkey kits with pre-verified paperwork for DISCOM net-metering approval. Eligible households receive direct DBT transfer to their bank accounts.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-center lg:items-end gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={onNavigateShop}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#245B45] hover:bg-[#1D4A38] text-white font-semibold text-xs tracking-wider uppercase flex items-center justify-center space-x-2 shadow-sm transition-all"
            >
              <span>View Subsidy Eligible Kits</span>
              <ArrowRight className="w-4 h-4 text-[#E8B94B]" />
            </button>
            <span className="text-[11px] font-mono text-[#737A74]">
              * Available on 1kW, 2kW & 3kW+ Residential Systems
            </span>
          </div>

        </div>
      </div>
    </section>
  )
}
