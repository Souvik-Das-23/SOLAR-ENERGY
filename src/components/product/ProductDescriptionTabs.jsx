import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileText,
  CheckCircle2,
  TrendingUp,
  ShieldAlert,
  Info,
  Award,
  Layers,
  Thermometer,
  Zap
} from 'lucide-react'

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'features', label: 'Key Features' },
  { id: 'benefits', label: 'Benefits' },
  { id: 'specs', label: 'Technical Specifications' },
  { id: 'warranty', label: 'Warranty Information' }
]

export default function ProductDescriptionTabs({ product }) {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="rounded-2xl bg-white border border-[#DDD6C8] shadow-sm overflow-hidden">
      {/* Tab Navigation Header */}
      <div className="flex border-b border-[#DDD6C8] bg-[#F4F0E8] overflow-x-auto scrollbar-none">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative py-4 px-6 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                isActive
                  ? 'text-[#153D32] font-semibold bg-white'
                  : 'text-[#556058] hover:text-[#153D32]'
              }`}
            >
              <span>{tab.label}</span>
              {isActive && (
                <motion.div
                  layoutId="productTabIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#153D32]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </div>

      {/* Tab Content Panel */}
      <div className="p-6 sm:p-8 lg:p-10 text-[#202722]">
        <AnimatePresence mode="wait">
          {/* 1. Overview */}
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 max-w-4xl"
            >
              <h3 className="text-xl font-medium text-[#153D32]">
                Architectural Performance Overview
              </h3>
              <p className="text-sm leading-relaxed text-[#404D44] font-light">
                {product.description}
              </p>
              <p className="text-sm leading-relaxed text-[#404D44] font-light">
                Engineered for continuous long-term irradiance harvest across high-heat and humid micro-climates, this unit features low degradation kinetics and high mechanical tolerance to structural wind shear and monsoonal rainfall.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#DDD6C8]">
                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#DDD6C8]">
                  <span className="text-[10px] font-mono text-[#8E94A0] uppercase">Module Purity</span>
                  <div className="text-lg font-medium text-[#153D32] mt-0.5">N-Type TOPCon</div>
                  <p className="text-xs text-[#556058] mt-1">Negligible light induced decay over 30 years</p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#DDD6C8]">
                  <span className="text-[10px] font-mono text-[#8E94A0] uppercase">Thermal Coeff</span>
                  <div className="text-lg font-medium text-[#153D32] mt-0.5">-0.30% / °C</div>
                  <p className="text-xs text-[#556058] mt-1">Optimized for tropical Indian high-temp operation</p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#DDD6C8]">
                  <span className="text-[10px] font-mono text-[#8E94A0] uppercase">DISCOM Ready</span>
                  <div className="text-lg font-medium text-[#153D32] mt-0.5">ALMM Tier-1</div>
                  <p className="text-xs text-[#556058] mt-1">Guaranteed subsidy and fast-track grid interconnection</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* 2. Key Features */}
          {activeTab === 'features' && (
            <motion.div
              key="features"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-medium text-[#153D32]">
                Key Engineering Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(product.keyFeatures || []).map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-[#FAF8F5] border border-[#DDD6C8] space-y-2"
                  >
                    <div className="flex items-center space-x-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#153D32] shrink-0" />
                      <h4 className="text-sm font-semibold text-[#153D32]">
                        {feat.title}
                      </h4>
                    </div>
                    <p className="text-xs text-[#556058] leading-relaxed pl-6.5 font-light">
                      {feat.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 3. Benefits */}
          {activeTab === 'benefits' && (
            <motion.div
              key="benefits"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-medium text-[#153D32]">
                Sustained Ownership Benefits
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(product.benefits || []).map((ben, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-[#FAF8F5] border border-[#DDD6C8] space-y-2"
                  >
                    <div className="flex items-center space-x-2.5">
                      <TrendingUp className="w-4 h-4 text-[#E9B949] shrink-0" />
                      <h4 className="text-sm font-semibold text-[#153D32]">
                        {ben.title}
                      </h4>
                    </div>
                    <p className="text-xs text-[#556058] leading-relaxed font-light">
                      {ben.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 4. Technical Specifications Table */}
          {activeTab === 'specs' && (
            <motion.div
              key="specs"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
                <h3 className="text-xl font-medium text-[#153D32]">
                  Certified Technical Parameters
                </h3>
                <span className="text-xs font-mono text-[#8E94A0] flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-[#E9B949]" />
                  Illustrative sample data for frontend demonstration
                </span>
              </div>

              {/* Specification Table */}
              <div className="rounded-xl border border-[#DDD6C8] overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FAF8F5] text-[#153D32] border-b border-[#DDD6C8] font-mono uppercase tracking-wider text-[11px]">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Parameter / Test Condition</th>
                      <th className="py-3 px-4 font-semibold">Certified Rating / Benchmark</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDD6C8] font-mono">
                    {(product.technicalSpecs || []).map((spec, sIdx) => (
                      <tr
                        key={sIdx}
                        className={sIdx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F5]/50'}
                      >
                        <td className="py-3 px-4 font-medium text-[#153D32] w-1/2">
                          {spec.label}
                        </td>
                        <td className="py-3 px-4 text-[#404D44] w-1/2">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* 5. Warranty Information */}
          {activeTab === 'warranty' && (
            <motion.div
              key="warranty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 max-w-4xl"
            >
              <div className="flex items-center space-x-3 text-[#153D32]">
                <Award className="w-6 h-6 text-[#E9B949]" />
                <h3 className="text-xl font-medium">
                  {product.warrantyInfo?.title || 'Performance Guarantee'}
                </h3>
              </div>

              <div className="space-y-4 text-sm text-[#404D44] font-light leading-relaxed">
                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#DDD6C8] space-y-1">
                  <h4 className="font-semibold text-[#153D32] text-xs uppercase tracking-wider font-mono">
                    Product Workmanship Warranty
                  </h4>
                  <p className="text-xs text-[#556058]">
                    {product.warrantyInfo?.productWarranty}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#DDD6C8] space-y-1">
                  <h4 className="font-semibold text-[#153D32] text-xs uppercase tracking-wider font-mono">
                    Linear Power Performance Warranty
                  </h4>
                  <p className="text-xs text-[#556058]">
                    {product.warrantyInfo?.performanceWarranty}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#DDD6C8] space-y-1">
                  <h4 className="font-semibold text-[#153D32] text-xs uppercase tracking-wider font-mono">
                    Service & Replacement Protocol
                  </h4>
                  <p className="text-xs text-[#556058]">
                    {product.warrantyInfo?.replacementProtocol}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
