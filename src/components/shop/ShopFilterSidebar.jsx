import React from 'react'
import { Filter, X, RotateCcw, Check, Sparkles } from 'lucide-react'
import { SHOP_CATEGORIES, SHOP_BRANDS } from '../../data/shopData'

const PRICE_TIERS = [
  { id: 'all', label: 'All Price Ranges', min: 0, max: Infinity },
  { id: 'under-25k', label: 'Under ₹25,000', min: 0, max: 25000 },
  { id: '25k-50k', label: '₹25,000 - ₹50,000', min: 25000, max: 50000 },
  { id: '50k-150k', label: '₹50,000 - ₹1,50,000', min: 50000, max: 150000 },
  { id: 'above-150k', label: 'Above ₹1,50,000', min: 150000, max: Infinity }
]

const WATTAGE_TIERS = [
  { id: 'all', label: 'All Capacities' },
  { id: 'under-500w', label: 'Under 500W' },
  { id: '500w-1kw', label: '500W - 1,000W' },
  { id: '1kw-5kw', label: '1kW - 5kW' },
  { id: 'above-5kw', label: 'Above 5kW' }
]

const AVAILABILITY_OPTIONS = [
  'All',
  'In Stock',
  'Pre-Order',
  'Architectural Reserve'
]

export default function ShopFilterSidebar({
  selectedCategory,
  onSelectCategory,
  selectedBrands,
  onToggleBrand,
  selectedPriceTier,
  onSelectPriceTier,
  selectedWattageTier,
  onSelectWattageTier,
  selectedAvailability,
  onSelectAvailability,
  onResetFilters,
  activeFilterCount,
  onCloseMobile
}) {
  return (
    <aside className="space-y-8 text-neutral-300">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gold-solar" />
          <h3 className="text-sm font-mono tracking-widest uppercase text-white font-medium">
            Filter System
          </h3>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-gold-solar text-neutral-950 text-[10px] font-mono font-bold">
              {activeFilterCount}
            </span>
          )}
        </div>

        {activeFilterCount > 0 && (
          <button
            onClick={onResetFilters}
            className="text-xs text-gold-solar hover:text-amber-200 flex items-center space-x-1 font-mono transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}

        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="md:hidden p-1.5 rounded-lg text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* 1. Category Filter */}
      <div className="space-y-3">
        <span className="text-xs font-mono uppercase tracking-widest text-white/90 block font-medium">
          Category
        </span>
        <div className="space-y-1.5 text-xs">
          <button
            onClick={() => onSelectCategory('All')}
            className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between transition-colors ${
              selectedCategory === 'All'
                ? 'bg-forest-brand text-white font-medium border border-gold-solar/40 shadow-sm'
                : 'hover:bg-white/5 text-neutral-300'
            }`}
          >
            <span>All Solutions</span>
          </button>

          {SHOP_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.name)}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between transition-colors ${
                selectedCategory === cat.name
                  ? 'bg-forest-brand text-white font-medium border border-gold-solar/40 shadow-sm'
                  : 'hover:bg-white/5 text-neutral-300'
              }`}
            >
              <span>{cat.name}</span>
              <span className="text-[10px] font-mono text-neutral-400">
                ({cat.count})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Brand Filter */}
      <div className="space-y-3 pt-2">
        <span className="text-xs font-mono uppercase tracking-widest text-white/90 block font-medium">
          Brand
        </span>
        <div className="space-y-2 text-xs">
          {SHOP_BRANDS.map((brand) => {
            const isChecked = selectedBrands.includes(brand)
            return (
              <label
                key={brand}
                className="flex items-center space-x-2.5 cursor-pointer hover:text-white transition-colors"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onToggleBrand(brand)}
                  className="sr-only"
                />
                <div
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                    isChecked
                      ? 'bg-gold-solar border-gold-solar text-black'
                      : 'border-white/20 bg-white/5 hover:border-white/40'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
                <span className={isChecked ? 'text-white font-medium' : 'text-neutral-300'}>
                  {brand}
                </span>
              </label>
            )
          })}
        </div>
      </div>

      {/* 3. Price Range Filter */}
      <div className="space-y-3 pt-2">
        <span className="text-xs font-mono uppercase tracking-widest text-white/90 block font-medium">
          Price Range (INR)
        </span>
        <div className="space-y-1.5 text-xs">
          {PRICE_TIERS.map((tier) => (
            <button
              key={tier.id}
              onClick={() => onSelectPriceTier(tier.id)}
              className={`w-full text-left px-3 py-1.5 rounded-lg transition-colors ${
                selectedPriceTier === tier.id
                  ? 'bg-white/10 text-gold-solar font-medium'
                  : 'hover:bg-white/5 text-neutral-300'
              }`}
            >
              {tier.label}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Wattage / Capacity Tier */}
      <div className="space-y-3 pt-2">
        <span className="text-xs font-mono uppercase tracking-widest text-white/90 block font-medium">
          Capacity Tier
        </span>
        <div className="space-y-1.5 text-xs">
          {WATTAGE_TIERS.map((tier) => (
            <button
              key={tier.id}
              onClick={() => onSelectWattageTier(tier.id)}
              className={`w-full text-left px-3 py-1.5 rounded-lg transition-colors ${
                selectedWattageTier === tier.id
                  ? 'bg-white/10 text-gold-solar font-medium'
                  : 'hover:bg-white/5 text-neutral-300'
              }`}
            >
              {tier.label}
            </button>
          ))}
        </div>
      </div>

      {/* 5. Availability Status */}
      <div className="space-y-3 pt-2">
        <span className="text-xs font-mono uppercase tracking-widest text-white/90 block font-medium">
          Availability Status
        </span>
        <div className="space-y-1.5 text-xs">
          {AVAILABILITY_OPTIONS.map((status) => (
            <button
              key={status}
              onClick={() => onSelectAvailability(status)}
              className={`w-full text-left px-3 py-1.5 rounded-lg transition-colors ${
                selectedAvailability === status
                  ? 'bg-white/10 text-emerald-400 font-medium'
                  : 'hover:bg-white/5 text-neutral-300'
              }`}
            >
              {status === 'All' ? 'All Inventory' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Apply Button on Mobile */}
      {onCloseMobile && (
        <div className="pt-4">
          <button
            onClick={onCloseMobile}
            className="w-full py-3 rounded-lg bg-gold-solar text-black font-semibold text-xs tracking-wide shadow-lg shadow-gold-solar/20"
          >
            Apply Filters
          </button>
        </div>
      )}
    </aside>
  )
}
