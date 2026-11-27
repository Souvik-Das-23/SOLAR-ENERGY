import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Grid,
  List,
  SlidersHorizontal,
  ChevronRight,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Sun,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react'
import { SHOP_CATEGORIES, SHOP_PRODUCTS, SHOP_BRANDS } from '../../data/shopData'
import ShopProductCard from './ShopProductCard'
import ShopFilterSidebar from './ShopFilterSidebar'
import ShopQuickViewModal from './ShopQuickViewModal'

export default function ShopLanding({ onNavigateHome, onAddToCart, onSelectProduct, initialCategory = 'All' }) {
  // Filter States
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedBrands, setSelectedBrands] = useState([])
  const [selectedPriceTier, setSelectedPriceTier] = useState('all')
  const [selectedWattageTier, setSelectedWattageTier] = useState('all')
  const [selectedAvailability, setSelectedAvailability] = useState('All')

  // Sorting and View Mode
  const [sortBy, setSortBy] = useState('featured')
  const [viewMode, setViewMode] = useState('grid')

  // Mobile Drawer & Quick View Modal State
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState(null)

  // Toggle brand in filter
  const handleToggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    )
  }

  // Reset all filters
  const handleResetFilters = () => {
    setSelectedCategory('All')
    setSelectedBrands([])
    setSelectedPriceTier('all')
    setSelectedWattageTier('all')
    setSelectedAvailability('All')
  }

  // Calculate active filter count
  const activeFilterCount = useMemo(() => {
    let count = 0
    if (selectedCategory !== 'All') count++
    if (selectedBrands.length > 0) count += selectedBrands.length
    if (selectedPriceTier !== 'all') count++
    if (selectedWattageTier !== 'all') count++
    if (selectedAvailability !== 'All') count++
    return count
  }, [selectedCategory, selectedBrands, selectedPriceTier, selectedWattageTier, selectedAvailability])

  // Filter & Sort Products
  const filteredProducts = useMemo(() => {
    let result = [...SHOP_PRODUCTS]

    // 1. Category
    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory)
    }

    // 2. Brands
    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand))
    }

    // 3. Price Tier
    if (selectedPriceTier === 'under-25k') {
      result = result.filter((p) => p.priceINR < 25000)
    } else if (selectedPriceTier === '25k-50k') {
      result = result.filter((p) => p.priceINR >= 25000 && p.priceINR <= 50000)
    } else if (selectedPriceTier === '50k-100k') {
      result = result.filter((p) => p.priceINR > 50000 && p.priceINR <= 100000)
    } else if (selectedPriceTier === 'above-100k') {
      result = result.filter((p) => p.priceINR > 100000)
    }

    // 4. Wattage Tier
    if (selectedWattageTier === 'low') {
      result = result.filter((p) => (p.wattageValue || 0) < 500)
    } else if (selectedWattageTier === 'mid') {
      result = result.filter((p) => (p.wattageValue || 0) >= 500 && (p.wattageValue || 0) <= 1000)
    } else if (selectedWattageTier === 'high') {
      result = result.filter((p) => (p.wattageValue || 0) > 1000 && (p.wattageValue || 0) <= 3500)
    } else if (selectedWattageTier === 'commercial') {
      result = result.filter((p) => (p.wattageValue || 0) > 3500)
    }

    // 5. Availability
    if (selectedAvailability !== 'All') {
      result = result.filter((p) => p.availability === selectedAvailability)
    }

    // 6. Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.priceINR - b.priceINR)
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.priceINR - a.priceINR)
    } else if (sortBy === 'newest') {
      result.sort((a, b) => b.id.localeCompare(a.id))
    } else if (sortBy === 'popularity') {
      result.sort((a, b) => b.reviewCount - a.reviewCount)
    } else {
      // 'featured'
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    return result
  }, [
    selectedCategory,
    selectedBrands,
    selectedPriceTier,
    selectedWattageTier,
    selectedAvailability,
    sortBy
  ])

  // Top best sellers for spotlight section
  const bestSellers = useMemo(() => {
    return SHOP_PRODUCTS.filter((p) => p.featured).slice(0, 4)
  }, [])

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#252A27] pt-28 pb-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-12">
        
        {/* 1. Minimal Breadcrumb Navigation */}
        <nav aria-label="Breadcrumbs" className="flex items-center space-x-2 text-xs font-mono text-[#737A74]">
          <button
            onClick={onNavigateHome}
            className="hover:text-[#245B45] transition-colors uppercase tracking-wider"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#A5ADA7]" />
          <span className="text-[#245B45] font-semibold uppercase tracking-wider">
            Shop Catalog
          </span>
          {selectedCategory !== 'All' && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-[#A5ADA7]" />
              <span className="text-[#252A27] font-semibold uppercase tracking-wider">
                {selectedCategory}
              </span>
            </>
          )}
        </nav>

        {/* 2. Editorial Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#245B45]/10 border border-[#245B45]/20 text-[11px] font-mono tracking-widest uppercase text-[#245B45] font-semibold">
            <Sun className="w-3.5 h-3.5 text-[#E8B94B]" />
            Official Indian Solar Retail Store
          </div>
          <h1 className="text-4xl sm:text-6xl font-light tracking-tight text-[#252A27] font-sans leading-[1.08]">
            Explore Solar Solutions.
          </h1>
          <p className="text-lg sm:text-xl text-[#737A74] font-light leading-relaxed">
            Thoughtfully selected energy products for a brighter tomorrow. From Tier-1 TOPCon panels to lithium storage.
          </p>
        </div>

        {/* 3. Premium Promotional Banner (PM Surya Ghar Subsidy) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#245B45] via-[#1F513D] to-[#174030] text-white p-8 sm:p-10 shadow-lg"
        >
          {/* Subtle Ambient Gold Radiance */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8B94B]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-[#E8B94B] text-neutral-950 text-[10px] font-mono font-bold tracking-wider uppercase">
                  National Solar Scheme
                </span>
                <span className="text-xs font-mono text-emerald-100">
                  PM Surya Ghar: Muft Bijli Yojana Certified
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-light text-white leading-snug">
                Claim up to <span className="text-[#E8B94B] font-semibold">₹78,000 Direct Subsidy</span> on Residential Rooftop Solar Arrays.
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/90 font-light max-w-2xl leading-relaxed">
                All featured kits and modules comply with ALMM (Approved List of Models and Manufacturers) guidelines and DCR domestic content criteria for seamless DISCOM net-metering approval.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-center gap-3">
              <button
                onClick={() => setSelectedCategory('Solar Kits')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-[#E8B94B] hover:bg-[#d8a83d] text-neutral-950 font-semibold text-xs tracking-wide shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <span>View Certified Solar Kits</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-[10px] font-mono text-emerald-100/80">
                * Eligible on 1kW, 2kW & 3kW+ Residential Systems
              </span>
            </div>
          </div>
        </motion.div>

        {/* 4. Beautiful Image-Based Category Cards */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#245B45] font-semibold">
                Hardware Departments
              </span>
              <h2 className="text-2xl font-semibold text-[#252A27]">
                Shop by Energy Category
              </h2>
            </div>
            {selectedCategory !== 'All' && (
              <button
                onClick={() => setSelectedCategory('All')}
                className="text-xs font-mono text-[#245B45] hover:text-[#174030] font-semibold transition-colors flex items-center gap-1"
              >
                <span>View All Categories</span>
                <span>&rarr;</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {SHOP_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.name

              return (
                <motion.div
                  key={cat.id}
                  whileHover={{ y: -4 }}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`group relative h-64 rounded-xl overflow-hidden border cursor-pointer transition-all duration-300 p-4 flex flex-col justify-between shadow-sm ${
                    isActive
                      ? 'border-[#245B45] ring-2 ring-[#245B45] shadow-md'
                      : 'border-[#E8EBE7] hover:border-[#245B45]/50 bg-white'
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                  {/* Top: Count Badge */}
                  <div className="relative z-10 flex justify-between items-start">
                    <span className="text-[10px] font-mono text-white bg-black/60 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/20">
                      {cat.count} Models
                    </span>
                    {isActive && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E8B94B] shadow-sm shadow-[#E8B94B]" />
                    )}
                  </div>

                  {/* Bottom: Title */}
                  <div className="relative z-10 space-y-1">
                    <h3 className="text-sm sm:text-base font-semibold text-white group-hover:text-[#E8B94B] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-[11px] text-neutral-200 font-light line-clamp-1 opacity-90">
                      {cat.headline}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* 5. Best Sellers Spotlight Carousel / Section */}
        {selectedCategory === 'All' && selectedBrands.length === 0 && (
          <div className="space-y-6 pt-4 border-t border-[#E8EBE7]">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#245B45] font-semibold">
                  Customer Top Picks
                </span>
                <h2 className="text-2xl font-semibold text-[#252A27]">
                  Best Sellers across India
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestSellers.map((product) => (
                <ShopProductCard
                  key={`bestseller-${product.id}`}
                  product={product}
                  viewMode="grid"
                  onQuickView={setQuickViewProduct}
                  onAddToCart={onAddToCart}
                  onViewDetails={onSelectProduct}
                />
              ))}
            </div>
          </div>
        )}

        {/* 6. Main Shopping Experience: Filter Sidebar + Products Grid */}
        <div className="pt-8 border-t border-[#E8EBE7]">
          
          {/* Controls Bar: Results Count, Mobile Filter Trigger, Sort, View Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E8EBE7]">
            {/* Left: Results count & Mobile Trigger */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsMobileFilterOpen(true)}
                type="button"
                className="lg:hidden px-4 py-2 rounded-lg bg-[#245B45] hover:bg-[#1e4d3a] text-xs font-semibold text-white flex items-center space-x-2 transition-colors shadow-sm"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#E8B94B]" />
                <span>Filters {activeFilterCount > 0 && `(${activeFilterCount})`}</span>
              </button>

              <div className="text-xs font-mono text-[#737A74]">
                Showing <span className="text-[#252A27] font-semibold">{filteredProducts.length}</span> of {SHOP_PRODUCTS.length} solutions
              </div>

              {activeFilterCount > 0 && (
                <button
                  onClick={handleResetFilters}
                  className="hidden sm:flex items-center space-x-1 text-xs font-mono text-[#245B45] hover:underline font-semibold"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Clear All</span>
                </button>
              )}
            </div>

            {/* Right: Sorting & View Mode Toggle */}
            <div className="flex items-center space-x-4">
              {/* Sorting Dropdown */}
              <div className="flex items-center space-x-2 text-xs">
                <span className="font-mono text-[#737A74] hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#FFFFFF] border border-[#E8EBE7] rounded-lg px-3 py-2 text-xs text-[#252A27] font-medium focus:outline-none focus:border-[#245B45] shadow-sm cursor-pointer"
                >
                  <option value="featured">Featured Solutions</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest Arrivals</option>
                  <option value="popularity">Popularity / Reviews</option>
                </select>
              </div>

              {/* View Toggle (Grid / List) */}
              <div className="flex items-center border border-[#E8EBE7] rounded-lg p-0.5 bg-[#F8F9F6]">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded transition-colors ${viewMode === 'grid' ? 'bg-[#245B45] text-white shadow-sm' : 'text-[#737A74] hover:text-[#252A27]'}`}
                  aria-label="Grid view"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded transition-colors ${viewMode === 'list' ? 'bg-[#245B45] text-white shadow-sm' : 'text-[#737A74] hover:text-[#252A27]'}`}
                  aria-label="List view"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Grid Layout with Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            
            {/* Desktop Filter Sidebar (3 cols) */}
            <div className="hidden lg:block lg:col-span-3 sticky top-28 p-6 rounded-2xl bg-[#FFFFFF] border border-[#E8EBE7] shadow-sm">
              <ShopFilterSidebar
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                selectedBrands={selectedBrands}
                onToggleBrand={handleToggleBrand}
                selectedPriceTier={selectedPriceTier}
                onSelectPriceTier={setSelectedPriceTier}
                selectedWattageTier={selectedWattageTier}
                onSelectWattageTier={setSelectedWattageTier}
                selectedAvailability={selectedAvailability}
                onSelectAvailability={setSelectedAvailability}
                onResetFilters={handleResetFilters}
                activeFilterCount={activeFilterCount}
              />
            </div>

            {/* Product Listing Grid / List (9 cols) */}
            <div className="lg:col-span-9">
              {filteredProducts.length === 0 ? (
                <div className="py-24 text-center rounded-2xl bg-[#F8F9F6] border border-[#E8EBE7] p-8 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-white border border-[#E8EBE7] mx-auto flex items-center justify-center text-[#737A74]">
                    <Sun className="w-6 h-6 text-[#E8B94B]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#252A27]">
                    No matching solar hardware found
                  </h3>
                  <p className="text-xs text-[#737A74] max-w-sm mx-auto">
                    Try adjusting your filters or clearing brand constraints to view all available energy solutions.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="mt-2 px-5 py-2.5 rounded-lg bg-[#245B45] hover:bg-[#1e4d3a] text-white font-semibold text-xs tracking-wide shadow-sm"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                      : 'space-y-4'
                  }
                >
                  {filteredProducts.map((product) => (
                    <ShopProductCard
                      key={product.id}
                      product={product}
                      viewMode={viewMode}
                      onQuickView={setQuickViewProduct}
                      onAddToCart={onAddToCart}
                      onViewDetails={onSelectProduct}
                    />
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>

      </div>

      {/* Mobile Slide-Over Filter Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />

            <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="w-screen max-w-sm bg-[#FFFFFF] border-l border-[#E8EBE7] p-6 overflow-y-auto shadow-2xl"
              >
                <ShopFilterSidebar
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  selectedBrands={selectedBrands}
                  onToggleBrand={handleToggleBrand}
                  selectedPriceTier={selectedPriceTier}
                  onSelectPriceTier={setSelectedPriceTier}
                  selectedWattageTier={selectedWattageTier}
                  onSelectWattageTier={setSelectedWattageTier}
                  selectedAvailability={selectedAvailability}
                  onSelectAvailability={setSelectedAvailability}
                  onResetFilters={handleResetFilters}
                  activeFilterCount={activeFilterCount}
                  onCloseMobile={() => setIsMobileFilterOpen(false)}
                />
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <ShopQuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={onAddToCart}
        />
      )}
    </div>
  )
}
