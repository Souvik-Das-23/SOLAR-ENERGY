import React from 'react'
import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Calendar,
  Truck,
  Download,
  ArrowRight,
  Sun,
  ShieldCheck,
  FileText,
  MapPin,
  ExternalLink
} from 'lucide-react'

export default function OrderConfirmationPage({ orderDetails, onNavigateHome, onNavigateShop }) {
  const details = orderDetails || {
    orderId: 'SE-2026-892410',
    date: 'November 27, 2026',
    items: [],
    shipping: {
      fullName: 'Rajesh Sharma',
      address: 'Plot 42, Green Glen Layout, Bellandur',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560103',
      discomProvider: 'BESCOM (Bangalore Electricity Supply Company)',
      consumerNumber: 'BES-78492019'
    },
    total: 142000,
    subsidyClaimed: '₹78,000 (PM Surya Ghar Direct Transfer)'
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#252A27] pt-28 pb-32">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 space-y-10">
        
        {/* Success Card Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="p-8 sm:p-12 rounded-3xl bg-[#F8F9F6] border border-[#E8EBE7] text-center space-y-4 shadow-sm"
        >
          <div className="w-16 h-16 rounded-full bg-[#245B45] text-white mx-auto flex items-center justify-center shadow-md">
            <CheckCircle2 className="w-10 h-10 stroke-[2]" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#245B45] font-semibold">
              Payment & Application Confirmed
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#252A27]">
              Thank You for Powering With Solar!
            </h1>
            <p className="text-sm text-[#737A74] max-w-md mx-auto">
              Your solar hardware order has been successfully logged. Our certified installation team is reviewing rooftop parameters.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E8EBE7] text-xs font-mono text-[#252A27] shadow-xs">
            <span>Order Reference:</span>
            <span className="font-bold text-[#245B45]">{details.orderId}</span>
          </div>
        </motion.div>

        {/* Order Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Shipping and DISCOM Info */}
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E8EBE7] space-y-4 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#252A27] flex items-center gap-2 border-b border-[#E8EBE7] pb-3">
              <MapPin className="w-4 h-4 text-[#245B45]" />
              Installation & DISCOM Manifest
            </h3>
            
            <div className="space-y-2 text-xs">
              <p className="font-bold text-[#252A27]">{details.shipping.fullName}</p>
              <p className="text-[#737A74]">{details.shipping.address}</p>
              <p className="text-[#737A74]">{details.shipping.city}, {details.shipping.state} - {details.shipping.pincode}</p>
            </div>

            <div className="pt-3 border-t border-[#E8EBE7] space-y-1 text-xs">
              <span className="text-[11px] font-mono text-[#737A74] uppercase block">DISCOM Net Metering</span>
              <p className="font-semibold text-[#245B45]">{details.shipping.discomProvider}</p>
              <p className="font-mono text-[#737A74]">CA: {details.shipping.consumerNumber}</p>
            </div>
          </div>

          {/* Delivery & PM Surya Ghar Timeline */}
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E8EBE7] space-y-4 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#252A27] flex items-center gap-2 border-b border-[#E8EBE7] pb-3">
              <Calendar className="w-4 h-4 text-[#245B45]" />
              Fulfillment Timeline
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#245B45] text-white flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">1</div>
                <div>
                  <span className="font-semibold text-[#252A27] block">Dispatch & Transit (Day 1 - 3)</span>
                  <span className="text-[#737A74] text-[11px]">Crated monocrystalline panels safely dispatched via insured freight.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#245B45]/20 text-[#245B45] flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">2</div>
                <div>
                  <span className="font-semibold text-[#252A27] block">Rooftop Structural Mounting (Day 4 - 5)</span>
                  <span className="text-[#737A74] text-[11px]">Certified engineers assemble HDGI elevated racking and inverter stringing.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#245B45]/20 text-[#245B45] flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">3</div>
                <div>
                  <span className="font-semibold text-[#252A27] block">DISCOM Net-Meter & Subsidy Credit (Day 6 - 10)</span>
                  <span className="text-[#737A74] text-[11px]">Bidirectional meter commissioning and Direct Benefit Transfer disbursement.</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#E8EBE7]">
          <button
            onClick={() => window.print()}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white border border-[#E8EBE7] hover:bg-[#F8F9F6] text-xs font-semibold uppercase tracking-wider text-[#252A27] flex items-center justify-center gap-2 shadow-xs transition-colors"
          >
            <Download className="w-4 h-4 text-[#245B45]" />
            <span>Download Invoice PDF</span>
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onNavigateHome}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white border border-[#E8EBE7] hover:bg-[#F8F9F6] text-xs font-semibold uppercase tracking-wider text-[#252A27] transition-colors"
            >
              Back to Home
            </button>
            <button
              onClick={onNavigateShop}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#245B45] hover:bg-[#1e4d3a] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <span>Explore More Hardware</span>
              <ArrowRight className="w-4 h-4 text-[#E8B94B]" />
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
