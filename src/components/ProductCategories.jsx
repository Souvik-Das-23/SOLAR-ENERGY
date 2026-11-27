import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { CATEGORIES } from '../data/solarData'

export default function ProductCategories({ onSelectCategory }) {
  return (
    <section id="categories" className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E8EBE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-wider text-[#245B45] font-bold">
              Product Departments
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#252A27]">
              Explore Solar Categories
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#737A74] max-w-md">
            Direct supply of genuine solar modules, hybrid inverters, energy storage banks, and pre-engineered rooftop packages.
          </p>
        </div>

        {/* Categories Grid (5 columns on desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onSelectCategory && onSelectCategory(cat.categoryName)}
              className="group cursor-pointer rounded-xl bg-[#FFFFFF] border border-[#E8EBE7] hover:border-[#245B45] p-3.5 flex flex-col justify-between transition-all duration-300 hover:shadow-card-hover"
            >
              {/* Category Image on Light Canvas */}
              <div className="relative w-full h-36 sm:h-44 rounded-lg overflow-hidden bg-[#F8F9F6] border border-[#E8EBE7] mb-3 flex items-center justify-center">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-[#FFFFFF]/90 text-[#252A27] flex items-center justify-center shadow-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#245B45]" />
                </div>
              </div>

              {/* Title & Metadata */}
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-[#252A27] group-hover:text-[#245B45] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-[11px] text-[#737A74] line-clamp-2 leading-relaxed">
                  {cat.subtitle}
                </p>
                <div className="pt-2 text-[10px] font-mono text-[#245B45] font-semibold">
                  {cat.itemCount} &rarr;
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
