import React from 'react'
import { MapPin, Zap } from 'lucide-react'
import { REAL_INSTALLATIONS } from '../data/solarData'

export default function RealInstallationGallery() {
  return (
    <section className="py-16 sm:py-20 bg-[#F8F9F6] border-b border-[#E8EBE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-wider text-[#245B45] font-bold">
              Real Installation Gallery
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#252A27]">
              Installed Rooftop Solar in Action
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#737A74] max-w-md">
            Real customer rooftop installations powered by hardware sourced directly through SOLAR ENERGY.
          </p>
        </div>

        {/* 3 Real Installation Visual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REAL_INSTALLATIONS.map((inst) => (
            <div
              key={inst.id}
              className="rounded-xl overflow-hidden bg-[#FFFFFF] border border-[#E8EBE7] shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              <div className="relative h-56 sm:h-64 overflow-hidden bg-[#E8EBE7]">
                <img
                  src={inst.image}
                  alt={inst.title}
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute bottom-3 left-3 bg-[#FFFFFF]/90 backdrop-blur-xs px-2.5 py-1 rounded text-xs font-semibold text-[#245B45] flex items-center gap-1 shadow-xs">
                  <Zap className="w-3.5 h-3.5 text-[#E8B94B]" />
                  <span>{inst.savings}</span>
                </div>
              </div>

              <div className="p-5 space-y-2">
                <div className="flex items-center space-x-1.5 text-xs text-[#737A74] font-mono">
                  <MapPin className="w-3.5 h-3.5 text-[#245B45]" />
                  <span>{inst.location}</span>
                </div>

                <h3 className="text-base font-bold text-[#252A27]">
                  {inst.title}
                </h3>

                <div className="pt-2 border-t border-[#E8EBE7] text-xs text-[#737A74] flex flex-wrap gap-2">
                  <span className="px-2 py-0.5 rounded bg-[#F8F9F6] border border-[#E8EBE7] text-[11px] font-mono">
                    {inst.panels}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#F8F9F6] border border-[#E8EBE7] text-[11px] font-mono">
                    {inst.inverter}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
