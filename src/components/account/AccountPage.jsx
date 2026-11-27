import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  User,
  ShoppingBag,
  Heart,
  MapPin,
  ShieldCheck,
  Settings,
  ChevronRight,
  Sun,
  Download,
  ExternalLink,
  Zap,
  CheckCircle2
} from 'lucide-react'

export default function AccountPage({ onNavigateHome, onNavigateShop }) {
  const [activeTab, setActiveTab] = useState('orders') // 'orders' | 'profile' | 'addresses' | 'warranty'

  // Sample past customer orders
  const pastOrders = [
    {
      id: 'SE-2026-782109',
      date: '14 Oct 2026',
      total: 135000,
      status: 'Commissioned & Active',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      items: [
        {
          name: 'Tata Power Solar 545W Mono PERC Half-Cut Module (x6)',
          specs: '3.27 kW Array • DCR Certified',
          price: 98000
        },
        {
          name: 'Luminous Solar NXG 1850 Smart Hybrid Solar Inverter',
          specs: '1500VA / 24V Pure Sine Wave',
          price: 37000
        }
      ]
    },
    {
      id: 'SE-2026-641902',
      date: '28 Aug 2026',
      total: 82000,
      status: 'Delivered',
      statusColor: 'text-blue-700 bg-blue-50 border-blue-200',
      items: [
        {
          name: 'Waaree LiFePO4 48V 100Ah Lithium Storage Battery',
          specs: '4.8kWh Usable Storage • 6,000 Cycles',
          price: 82000
        }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#252A27] pt-28 pb-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-10">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumbs" className="flex items-center space-x-2 text-xs font-mono text-[#737A74]">
          <button onClick={onNavigateHome} className="hover:text-[#245B45] transition-colors uppercase">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#A5ADA7]" />
          <span className="text-[#245B45] font-semibold uppercase">
            Customer Dashboard
          </span>
        </nav>

        {/* User Profile Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#F8F9F6] border border-[#E8EBE7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-full bg-[#245B45] text-white flex items-center justify-center font-bold text-xl shadow-md">
              RS
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-[#252A27]">
                  Rajesh Sharma
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-[#245B45]/10 text-[#245B45] text-[11px] font-mono font-semibold">
                  Active Solar Producer
                </span>
              </div>
              <p className="text-xs text-[#737A74] mt-0.5 font-mono">
                rajesh.sharma@example.com • +91 98765 43210
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-[#E8EBE7] shadow-xs">
            <div className="text-center px-3 border-r border-[#E8EBE7]">
              <span className="text-xs text-[#737A74] block">Solar Array</span>
              <span className="text-base font-bold text-[#245B45]">5.2 kWp</span>
            </div>
            <div className="text-center px-3">
              <span className="text-xs text-[#737A74] block">DISCOM Subsidy</span>
              <span className="text-base font-bold text-[#252A27]">Credited</span>
            </div>
          </div>
        </div>

        {/* Dashboard Tabs & Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Navigation Sidebar (3 cols) */}
          <div className="lg:col-span-3 space-y-1">
            {[
              { id: 'orders', label: 'My Solar Orders', icon: ShoppingBag, count: 2 },
              { id: 'warranty', label: 'Warranty & Certs', icon: ShieldCheck, count: null },
              { id: 'addresses', label: 'Saved Rooftops', icon: MapPin, count: 1 },
              { id: 'profile', label: 'Account Settings', icon: Settings, count: null }
            ].map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between p-3.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#245B45] text-white shadow-sm'
                      : 'text-[#737A74] hover:bg-[#F8F9F6] hover:text-[#252A27]'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.count !== null && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                        isActive ? 'bg-white/20 text-white' : 'bg-[#E8EBE7] text-[#252A27]'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          {/* Main Tab Panels (9 cols) */}
          <div className="lg:col-span-9 space-y-6">
            
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#252A27]">
                  Order History & Rooftop Hardware
                </h3>

                {pastOrders.map((order) => (
                  <div
                    key={order.id}
                    className="p-6 rounded-2xl bg-white border border-[#E8EBE7] shadow-sm space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8EBE7] pb-4">
                      <div>
                        <span className="text-xs font-mono font-bold text-[#245B45] block">
                          {order.id}
                        </span>
                        <span className="text-xs text-[#737A74]">Placed on {order.date}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${order.statusColor}`}>
                          {order.status}
                        </span>
                        <span className="text-base font-bold text-[#252A27]">
                          ₹{order.total.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-xs">
                          <div>
                            <h4 className="font-semibold text-[#252A27]">{item.name}</h4>
                            <p className="text-[11px] font-mono text-[#737A74]">{item.specs}</p>
                          </div>
                          <span className="font-bold text-[#252A27]">
                            ₹{item.price.toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-[#E8EBE7] flex items-center justify-between text-xs font-mono">
                      <span className="text-[#245B45] flex items-center gap-1 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        PM Surya Ghar Subsidy Claim Cleared
                      </span>
                      <button
                        onClick={() => window.print()}
                        className="text-[#245B45] hover:underline flex items-center gap-1 font-semibold"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download Invoice
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'warranty' && (
              <div className="p-6 rounded-2xl bg-white border border-[#E8EBE7] shadow-sm space-y-4">
                <h3 className="text-lg font-bold text-[#252A27]">
                  Warranty Certificates & ALMM Compliance
                </h3>
                <p className="text-xs text-[#737A74]">
                  All photovoltaic modules supplied by SOLAR ENERGY are protected by a 25-year linear performance warranty.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="p-4 rounded-xl bg-[#F8F9F6] border border-[#E8EBE7] flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-[#252A27]">Tata Power Solar 25-Year Performance Bond</h4>
                      <p className="text-[11px] font-mono text-[#737A74]">Valid through Nov 2051 • ALMM Listed Module</p>
                    </div>
                    <button className="px-3 py-1.5 rounded-lg bg-white border border-[#E8EBE7] text-xs font-semibold text-[#245B45] hover:bg-[#F8F9F6]">
                      View Certificate
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F8F9F6] border border-[#E8EBE7] flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-[#252A27]">Luminous NXG Inverter 5-Year Comprehensive Warranty</h4>
                      <p className="text-[11px] font-mono text-[#737A74]">Valid through Oct 2031</p>
                    </div>
                    <button className="px-3 py-1.5 rounded-lg bg-white border border-[#E8EBE7] text-xs font-semibold text-[#245B45] hover:bg-[#F8F9F6]">
                      View Certificate
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="p-6 rounded-2xl bg-white border border-[#E8EBE7] shadow-sm space-y-4">
                <h3 className="text-lg font-bold text-[#252A27]">
                  Registered Installation Rooftops
                </h3>
                <div className="p-4 rounded-xl bg-[#F8F9F6] border border-[#E8EBE7] space-y-2">
                  <span className="text-[10px] font-mono font-bold uppercase text-[#245B45] bg-[#245B45]/10 px-2 py-0.5 rounded">
                    Primary Rooftop
                  </span>
                  <h4 className="text-xs font-bold text-[#252A27]">Plot 42, Green Glen Layout, Bellandur</h4>
                  <p className="text-xs text-[#737A74]">Bengaluru, Karnataka - 560103</p>
                  <p className="text-[11px] font-mono text-[#737A74]">DISCOM: BESCOM • CA: BES-78492019</p>
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="p-6 rounded-2xl bg-white border border-[#E8EBE7] shadow-sm space-y-4">
                <h3 className="text-lg font-bold text-[#252A27]">
                  Account Settings
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-[#737A74] block">Full Name</label>
                    <p className="font-semibold text-[#252A27]">Rajesh Sharma</p>
                  </div>
                  <div>
                    <label className="text-[#737A74] block">Phone</label>
                    <p className="font-semibold text-[#252A27]">+91 98765 43210</p>
                  </div>
                  <div>
                    <label className="text-[#737A74] block">Email</label>
                    <p className="font-semibold text-[#252A27]">rajesh.sharma@example.com</p>
                  </div>
                  <div>
                    <label className="text-[#737A74] block">Account Status</label>
                    <p className="font-semibold text-[#245B45]">Verified DISCOM Consumer</p>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  )
}
