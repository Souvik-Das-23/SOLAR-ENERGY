import React from 'react'
import { Filter, X, RotateCcw, Check } from 'lucide-react'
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
    <aside className="space-y-6 text-[#252A27]">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-[#E8EBE7]">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-[#245B45]" />
          <h3 className="text-xs font-mono tracking-wider uppercase text-[#252A27] font-bold">
            Filter Products
          </h3>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-[#245B45] text-white text-[10px] font-mono font-bold">
              {activeFilterCount}
            </span>
          )}
        </div>

        {activeFilterCount > 0 && (
          <button
            onClick={onResetFilters}
            className="text-xs text-[#245B45] hover:underline flex items-center space-x-1 font-mono"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}

        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="lg:hidden p-1 rounded-lg text-[#737A74] hover:text-[#252A27]"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* 1. Category Filter */}
      <div className="space-y-2.5">
        <span className="text-xs font-mono uppercase tracking-wider text-[#252A27] font-bold block">
          Equipment Category
        </span>
        <div className="space-y-1 text-xs">
          <button
            onClick={() => onSelectCategory('All')}
            className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between transition-colors ${
              selectedCategory === 'All'
                ? 'bg-[#EBF2EE] text-[#245B45] font-semibold border border-[#D4E3DA]'
                : 'hover:bg-[#F8F9F6] text-[#252A27]'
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
                  ? 'bg-[#EBF2EE] text-[#245B45] font-semibold border border-[#D4E3DA]'
                  : 'hover:bg-[#F8F9F6] text-[#252A27]'
              }`}
            >
              <span>{cat.name}</span>
              <span className="text-[10px] font-mono text-[#737A74]">
                ({cat.count})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Brand Filter */}
      <div className="space-y-2.5 pt-2 border-t border-[#E8EBE7]">
        <span className="text-xs font-mono uppercase tracking-wider text-[#252A27] font-bold block">
          Manufacturer Brand
        </span>
        <div className="space-y-2 text-xs">
          {SHOP_BRANDS.map((brand) => {
            const isChecked = selectedBrands.includes(brand)
            return (
              <label
                key={brand}
                className="flex items-center space-x-2.5 cursor-pointer hover:text-[#245B45] transition-colors"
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
                      ? 'bg-[#245B45] border-[#245B45] text-white'
                      : 'border-[#D9DED8] bg-white hover:border-[#245B45]'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
                <span className={isChecked ? 'text-[#245B45] font-semibold' : 'text-[#252A27]'}>
                  {brand}
                </span>
              </label>
            )
          })}
        </div>
      </div>

      {/* 3. Price Range Filter */}
      <div className="space-y-2.5 pt-2 border-t border-[#E8EBE7]">
        <span className="text-xs font-mono uppercase tracking-wider text-[#252A27] font-bold block">
          Price Range (INR)
        </span>
        <div className="space-y-1 text-xs">
          {PRICE_TIERS.map((tier) => (
            <button
              key={tier.id}
              onClick={() => onSelectPriceTier(tier.id)}
              className={`w-full text-left px-3 py-1.5 rounded-lg transition-colors ${
                selectedPriceTier === tier.id
                  ? 'bg-[#EBF2EE] text-[#245B45] font-semibold'
                  : 'hover:bg-[#F8F9F6] text-[#737A74]'
              }`}
            >
              {tier.label}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Wattage / Capacity Tier */}
      <div className="space-y-2.5 pt-2 border-t border-[#E8EBE7]">
        <span className="text-xs font-mono uppercase tracking-wider text-[#252A27] font-bold block">
          Rated Capacity
        </span>
        <div className="space-y-1 text-xs">
          {WATTAGE_TIERS.map((tier) => (
            <button
              key={tier.id}
              onClick={() => onSelectWattageTier(tier.id)}
              className={`w-full text-left px-3 py-1.5 rounded-lg transition-colors ${
                selectedWattageTier === tier.id
                  ? 'bg-[#EBF2EE] text-[#245B45] font-semibold'
                  : 'hover:bg-[#F8F9F6] text-[#737A74]'
              }`}
            >
              {tier.label}
            </button>
          ))}
        </div>
      </div>

      {/* 5. Availability Status */}
      <div className="space-y-2.5 pt-2 border-t border-[#E8EBE7]">
        <span className="text-xs font-mono uppercase tracking-wider text-[#252A27] font-bold block">
          Stock Status
        </span>
        <div className="space-y-1 text-xs">
          {AVAILABILITY_OPTIONS.map((status) => (
            <button
              key={status}
              onClick={() => onSelectAvailability(status)}
              className={`w-full text-left px-3 py-1.5 rounded-lg transition-colors ${
                selectedAvailability === status
                  ? 'bg-[#EBF2EE] text-[#245B45] font-semibold'
                  : 'hover:bg-[#F8F9F6] text-[#737A74]'
              }`}
            >
              {status === 'All' ? 'All Inventory' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Apply Button on Mobile */}
      {onCloseMobile && (
        <div className="pt-4 border-t border-[#E8EBE7]">
          <button
            onClick={onCloseMobile}
            className="w-full py-3 rounded-lg bg-[#245B45] text-white font-semibold text-xs tracking-wider uppercase shadow-sm"
          >
            Apply Filters
          </button>
        </div>
      )}
    </aside>
  )
}
