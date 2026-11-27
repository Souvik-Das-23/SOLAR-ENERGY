import React from 'react'
import { ShieldCheck, Truck, Award, Headphones } from 'lucide-react'
import { WHY_CHOOSE_US } from '../data/solarData'

const ICONS = [ShieldCheck, Truck, Award, Headphones]

export default function WhyShopWithUs() {
  return (
    <section className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E8EBE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-wider text-[#245B45] font-bold">
            Customer Assurance
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#252A27]">
            Why Shop with SOLAR ENERGY
          </h2>
          <p className="text-xs sm:text-sm text-[#737A74]">
            India's dedicated online destination for genuine, verified solar hardware and turnkey rooftop equipment.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICONS[idx] || ShieldCheck

            return (
              <div
                key={item.id}
                className="p-6 rounded-xl bg-[#F8F9F6] border border-[#E8EBE7] space-y-3 hover:border-[#D4E3DA] transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-[#EBF2EE] text-[#245B45] flex items-center justify-center">
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>
                <h3 className="text-base font-bold text-[#252A27]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#737A74] leading-relaxed">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
