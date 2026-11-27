import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, CheckCircle, ThumbsUp, MessageSquare, Send, Sparkles } from 'lucide-react'

export default function ProductReviewsSection({ product }) {
  const [reviewsList, setReviewsList] = useState(product.reviews || [])
  const [newRating, setNewRating] = useState(5)
  const [hoverRating, setHoverRating] = useState(0)
  const [authorName, setAuthorName] = useState('')
  const [reviewTitle, setReviewTitle] = useState('')
  const [reviewComment, setReviewComment] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!authorName.trim() || !reviewComment.trim()) return

    const newReview = {
      id: `rev-${Date.now()}`,
      author: authorName,
      location: 'India Verified Buyer',
      system: 'Residential Installation',
      rating: newRating,
      date: 'Just now',
      title: reviewTitle || 'Outstanding solar hardware',
      comment: reviewComment
    }

    setReviewsList([newReview, ...reviewsList])
    setIsSubmitted(true)
    setAuthorName('')
    setReviewTitle('')
    setReviewComment('')
    setTimeout(() => setIsSubmitted(false), 3500)
  }

  // Distribution breakdown calculation
  const totalCount = reviewsList.length
  const distribution = [
    { stars: 5, percentage: 82, count: Math.ceil(totalCount * 0.82) },
    { stars: 4, percentage: 14, count: Math.ceil(totalCount * 0.14) },
    { stars: 3, percentage: 3, count: 1 },
    { stars: 2, percentage: 1, count: 0 },
    { stars: 1, percentage: 0, count: 0 }
  ]

  return (
    <section id="reviews-section" className="space-y-10 pt-4">
      {/* Header */}
      <div className="space-y-2">
        <span className="text-xs font-mono uppercase tracking-widest text-[#153D32] font-semibold">
          Customer Endorsements
        </span>
        <h2 className="text-2xl sm:text-3xl font-light text-[#153D32]">
          Verified Reviews & Ratings
        </h2>
      </div>

      {/* Rating Summary & Distribution Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center p-6 sm:p-8 rounded-2xl bg-white border border-[#DDD6C8] shadow-sm">
        {/* Left: Overall Score (4 cols) */}
        <div className="md:col-span-4 text-center md:text-left space-y-2 border-b md:border-b-0 md:border-r border-[#DDD6C8] pb-6 md:pb-0 md:pr-8">
          <div className="text-5xl sm:text-6xl font-light text-[#153D32] font-sans">
            {product.rating}
          </div>
          <div className="flex items-center justify-center md:justify-start space-x-1 text-[#E9B949]">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${
                  i < Math.floor(product.rating) ? 'fill-current text-[#E9B949]' : 'text-neutral-300'
                }`}
              />
            ))}
          </div>
          <p className="text-xs text-[#556058] font-mono">
            Based on {product.reviewsCount} customer reviews across India
          </p>
        </div>

        {/* Right: Distribution Bars (8 cols) */}
        <div className="md:col-span-8 space-y-2.5">
          {distribution.map((item) => (
            <div key={item.stars} className="flex items-center space-x-3 text-xs font-mono text-[#556058]">
              <span className="w-12 text-right text-[#153D32] font-medium">{item.stars} Star</span>
              <div className="flex-1 h-2 rounded-full bg-[#ECE8DF] overflow-hidden">
                <div
                  className="h-full bg-[#153D32] rounded-full transition-all duration-700"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
              <span className="w-10 text-right text-[#8E94A0]">{item.percentage}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews List & Submission Form Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Existing Reviews Column (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-base font-semibold text-[#153D32] uppercase tracking-wider font-mono text-xs">
            Recent Client Testimonials ({reviewsList.length})
          </h3>

          <div className="space-y-4">
            {reviewsList.map((rev) => (
              <div
                key={rev.id}
                className="p-6 rounded-2xl bg-white border border-[#DDD6C8] shadow-sm space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-1 text-[#E9B949]">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating ? 'fill-current text-[#E9B949]' : 'text-neutral-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-mono text-[#8E94A0]">{rev.date}</span>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[#153D32]">
                    {rev.title}
                  </h4>
                  <p className="text-xs text-[#404D44] font-light leading-relaxed mt-1.5">
                    {rev.comment}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#DDD6C8] flex items-center justify-between text-xs text-[#556058]">
                  <div className="flex items-center space-x-1.5">
                    <span className="font-medium text-[#153D32]">{rev.author}</span>
                    <span className="text-[#8E94A0]">({rev.location})</span>
                    <span className="inline-flex items-center gap-0.5 text-emerald-700 font-mono text-[10px]">
                      <CheckCircle className="w-3 h-3 text-emerald-600" />
                      Verified
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#8E94A0] hidden sm:inline">
                    {rev.system}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Review Submission UI Demo (5 cols) */}
        <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-[#FAF8F5] border border-[#DDD6C8] shadow-sm space-y-4">
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-[#153D32]">
              Share Your Installation Experience
            </h3>
            <p className="text-xs text-[#556058] font-light">
              Submit an architectural review to guide prospective clean energy adopters.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {/* Interactive Star Picker */}
            <div className="space-y-1.5">
              <label className="font-mono uppercase text-[#153D32] font-semibold block text-[11px]">
                Your Rating
              </label>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setNewRating(star)}
                    className="p-1 text-[#E9B949] hover:scale-110 transition-transform"
                    aria-label={`Rate ${star} stars`}
                  >
                    <Star
                      className={`w-6 h-6 ${
                        (hoverRating || newRating) >= star
                          ? 'fill-current text-[#E9B949]'
                          : 'text-[#DDD6C8]'
                      }`}
                    />
                  </button>
                ))}
                <span className="font-mono text-xs text-[#153D32] ml-2">
                  {newRating} / 5 Stars
                </span>
              </div>
            </div>

            {/* Author Name */}
            <div className="space-y-1">
              <label className="font-mono uppercase text-[#153D32] font-semibold block text-[11px]">
                Name & City
              </label>
              <input
                type="text"
                placeholder="e.g. Ar. Ananya Sharma (Mumbai)"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                required
                className="w-full bg-white border border-[#DDD6C8] rounded-xl px-3.5 py-2.5 text-xs text-[#202722] focus:outline-none focus:border-[#153D32]"
              />
            </div>

            {/* Title */}
            <div className="space-y-1">
              <label className="font-mono uppercase text-[#153D32] font-semibold block text-[11px]">
                Review Headline
              </label>
              <input
                type="text"
                placeholder="e.g. Outstanding build quality and high generation yield"
                value={reviewTitle}
                onChange={(e) => setReviewTitle(e.target.value)}
                className="w-full bg-white border border-[#DDD6C8] rounded-xl px-3.5 py-2.5 text-xs text-[#202722] focus:outline-none focus:border-[#153D32]"
              />
            </div>

            {/* Comment */}
            <div className="space-y-1">
              <label className="font-mono uppercase text-[#153D32] font-semibold block text-[11px]">
                Detailed Review
              </label>
              <textarea
                rows={4}
                placeholder="Describe low-light performance, ease of structural mounting, DISCOM approval, or inverter synergy..."
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                required
                className="w-full bg-white border border-[#DDD6C8] rounded-xl p-3.5 text-xs text-[#202722] focus:outline-none focus:border-[#153D32]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-5 rounded-xl bg-[#153D32] hover:bg-[#1E4D40] text-white font-semibold text-xs tracking-wider uppercase flex items-center justify-center space-x-2 shadow-md transition-colors"
            >
              <Send className="w-3.5 h-3.5 text-[#E9B949]" />
              <span>Submit Review (Demo)</span>
            </button>

            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center space-x-2"
                >
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Thank you! Your testimonial has been published in demo mode.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>

      </div>
    </section>
  )
}
