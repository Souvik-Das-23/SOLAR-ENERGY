import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, ArrowLeft, Sun, Sparkles } from 'lucide-react'
import { getProductDetails } from '../../data/productDetailsData'
import { SHOP_PRODUCTS } from '../../data/shopData'
import ProductGallery from './ProductGallery'
import ProductConfiguration from './ProductConfiguration'
import ProductDescriptionTabs from './ProductDescriptionTabs'
import ProductReviewsSection from './ProductReviewsSection'
import BuyNowModal from './BuyNowModal'
import ShopProductCard from '../shop/ShopProductCard'

export default function ProductDetailsPage({
  productId,
  onNavigateHome,
  onNavigateShop,
  onSelectProduct,
  onAddToCart
}) {
  const [buyNowOrder, setBuyNowOrder] = useState(null)

  // Find product by id from SHOP_PRODUCTS or fallback to first product
  const rawProduct = useMemo(() => {
    return (
      SHOP_PRODUCTS.find((p) => p.id === productId) ||
      SHOP_PRODUCTS[0]
    )
  }, [productId])

  const product = useMemo(() => {
    return getProductDetails(rawProduct)
  }, [rawProduct])

  // Get 4 related products (same category or alternative brands)
  const relatedProducts = useMemo(() => {
    return SHOP_PRODUCTS.filter((p) => p.id !== rawProduct.id && (p.category === rawProduct.category || p.brand === rawProduct.brand))
      .slice(0, 4)
  }, [rawProduct])

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#252A27] pt-28 pb-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16">
        
        {/* Minimal Breadcrumb Navigation & Back to Shop */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
          <nav aria-label="Breadcrumbs" className="flex items-center space-x-2 text-[#737A74]">
            <button
              onClick={onNavigateHome}
              className="hover:text-[#245B45] transition-colors uppercase tracking-wider"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#A5ADA7]" />
            <button
              onClick={onNavigateShop}
              className="hover:text-[#245B45] transition-colors uppercase tracking-wider"
            >
              Shop
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#A5ADA7]" />
            <button
              onClick={onNavigateShop}
              className="hover:text-[#245B45] transition-colors uppercase tracking-wider hidden sm:inline"
            >
              {product.category}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#A5ADA7] hidden sm:inline" />
            <span className="text-[#245B45] font-semibold uppercase tracking-wider truncate max-w-[200px] sm:max-w-[320px]">
              {product.name}
            </span>
          </nav>

          <button
            onClick={onNavigateShop}
            className="flex items-center space-x-1.5 text-[#245B45] hover:text-[#174030] font-semibold tracking-wide uppercase transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Products</span>
          </button>
        </div>

        {/* 1. Main Product Section (2-Column Desktop Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Product Gallery (6 cols) */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <ProductGallery
              images={product.gallery}
              productName={product.name}
              brand={product.brand}
              discountPercent={product.discountPercent}
            />
          </div>

          {/* Right: Product Information & Configuration (6 cols) */}
          <div className="lg:col-span-6">
            <ProductConfiguration
              product={product}
              onAddToCart={onAddToCart}
              onBuyNow={(order) => setBuyNowOrder(order)}
            />
          </div>
        </div>

        {/* 2. In-Depth Tabbed Description & Technical Specifications */}
        <div className="pt-8 border-t border-[#E8EBE7]">
          <ProductDescriptionTabs product={product} />
        </div>

        {/* 3. Verified Customer Reviews & Rating Distribution */}
        <div className="pt-8 border-t border-[#E8EBE7]">
          <ProductReviewsSection product={product} />
        </div>

        {/* 4. Related Products Section */}
        <div className="pt-12 border-t border-[#E8EBE7] space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase tracking-widest text-[#245B45] font-semibold">
                Synchronized Hardware
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#252A27]">
                Related Energy Solutions
              </h2>
            </div>
            <button
              onClick={onNavigateShop}
              className="text-xs font-mono text-[#245B45] hover:text-[#174030] font-semibold uppercase tracking-wider"
            >
              View Full Catalog &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <div
                key={rel.id}
                onClick={() => onSelectProduct && onSelectProduct(rel.id)}
                className="cursor-pointer"
              >
                <ShopProductCard
                  product={rel}
                  viewMode="grid"
                  onQuickView={() => onSelectProduct && onSelectProduct(rel.id)}
                  onAddToCart={onAddToCart}
                />
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Buy Now Demo Modal */}
      {buyNowOrder && (
        <BuyNowModal
          orderData={buyNowOrder}
          onClose={() => setBuyNowOrder(null)}
        />
      )}
    </div>
  )
}
