import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingCart,
  Trash2,
  ArrowRight,
  Tag,
  Clock,
  ShieldCheck,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { useCart } from '../context/useCart';
import { formatINR } from '../data/pricingConfig';
import SeoHead from '../components/SeoHead';
import CTAButton from '../components/CTAButton';

export default function Cart() {
  const {
    cartItems,
    cartCount,
    subtotal,
    totalDiscount,
    grandTotal,
    discountPercent,
    removeFromCart,
    clearCart,
  } = useCart();

  return (
    <div className="min-h-[75vh] bg-[#F8FBFE] py-12 md:py-16">
      <SeoHead
        title="Your Course Cart"
        description="Review your selected RIS NextGen courses, flat 33% scholarship discount, and proceed to secure Razorpay checkout."
        path="/cart"
        noIndex
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-6 border-b border-[#D8E8F8]">
          <div>
            <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[#5B6B82] mb-2">
              <Link to="/" className="hover:text-[#0B3A8C]">Home</Link>
              <span className="mx-2">/</span>
              <Link to="/courses" className="hover:text-[#0B3A8C]">Courses</Link>
              <span className="mx-2">/</span>
              <span className="text-[#0B3A8C]">Cart</span>
            </nav>
            <h1 className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl sm:text-4xl text-[#0A1A33] flex items-center gap-3">
              <ShoppingCart className="w-8 h-8 text-[#0B3A8C]" />
              <span>Your Learning Cart ({cartCount})</span>
            </h1>
          </div>

          {cartCount > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-semibold text-rose-700 hover:text-rose-800 hover:underline self-start sm:self-auto cursor-pointer"
            >
              Clear All Courses
            </button>
          )}
        </div>

        {cartCount === 0 ? (
          <div className="bg-white rounded-3xl p-12 border border-[#D8E8F8] text-center max-w-xl mx-auto shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-[#EAF5FF] text-[#0B3A8C] mx-auto flex items-center justify-center mb-4">
              <ShoppingCart className="w-8 h-8 text-[#1565C0]" />
            </div>
            <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0A1A33] mb-2">
              Your Cart is Currently Empty
            </h2>
            <p className="text-sm text-[#5B6B82] mb-6">
              Explore our live mentor-led courses — every course includes a flat {discountPercent}% scholarship discount applied automatically.
            </p>
            <CTAButton to="/courses" variant="gradient" size="lg" icon={BookOpen} iconPosition="left">
              Browse All Courses
            </CTAButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {cartItems.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl p-4 sm:p-6 border border-[#D8E8F8] shadow-xs flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between"
                >
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <Link to={`/courses/${item.slug}`} className="shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-24 h-20 sm:w-32 sm:h-24 object-cover rounded-xl border border-[#E1ECF8]"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#EAF5FF] text-[#0B3A8C]">
                          {item.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                          <Tag className="w-3 h-3" />
                          {item.discountPercent}% OFF
                        </span>
                      </div>

                      <Link
                        to={`/courses/${item.slug}`}
                        className="font-['Plus_Jakarta_Sans'] font-bold text-lg sm:text-xl text-[#0A1A33] hover:text-[#1565C0] transition-colors block"
                      >
                        {item.title}
                      </Link>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#5B6B82] mt-1">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#1565C0]" />
                          {item.duration}
                        </span>
                        <span>&bull;</span>
                        <span>{item.level}</span>
                      </div>

                      {/* Price breakdown per item */}
                      <div className="mt-3 flex flex-wrap items-baseline gap-3 text-sm">
                        <span className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl text-[#0B3A8C]">
                          {formatINR(item.discountedPrice)}
                        </span>
                        <span className="text-xs text-[#5B6B82] line-through">
                          {formatINR(item.originalPrice)}
                        </span>
                        <span className="text-xs font-semibold text-emerald-700">
                          Save {formatINR(item.discountAmount)} ({item.discountPercent}%)
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.title} from cart`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-200 bg-rose-50/70 text-rose-700 hover:bg-rose-100 text-xs font-bold transition-colors self-end sm:self-center cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </article>
              ))}
            </div>

            {/* Cumulative Order Summary + Disabled EMI Section */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#D8E8F8] shadow-md">
                <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0A1A33] mb-4 pb-3 border-b border-[#E1ECF8]">
                  Order Summary
                </h2>

                <div className="space-y-3 text-sm mb-6">
                  <div className="flex items-center justify-between text-[#5B6B82]">
                    <span>Subtotal ({cartCount} {cartCount === 1 ? 'course' : 'courses'})</span>
                    <span className="font-semibold text-[#0A1A33]">{formatINR(subtotal)}</span>
                  </div>

                  <div className="flex items-center justify-between text-emerald-700">
                    <span>Flat {discountPercent}% Scholarship Discount</span>
                    <span className="font-bold">-{formatINR(totalDiscount)}</span>
                  </div>

                  <div className="pt-3 border-t border-[#E1ECF8] flex items-baseline justify-between">
                    <span className="font-bold text-[#0A1A33] text-base">Grand Total</span>
                    <span className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl text-[#0B3A8C]">
                      {formatINR(grandTotal)}
                    </span>
                  </div>
                </div>

                {/* Disabled EMI Coming Soon Section (Task 3d) */}
                <div
                  aria-disabled="true"
                  className="mb-6 p-4 rounded-2xl bg-slate-100/90 border border-dashed border-slate-300 opacity-75 select-none cursor-not-allowed"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-slate-500" />
                      <span>EMI Options</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-300">
                      EMI Options – Coming Soon
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Monthly installment plans are currently unavailable and disabled. Full discounted checkout is live via Razorpay.
                  </p>
                </div>

                <CTAButton
                  to="/checkout"
                  variant="gradient"
                  size="lg"
                  fullWidth
                  icon={ArrowRight}
                  iconPosition="right"
                >
                  Proceed to Checkout
                </CTAButton>

                <div className="mt-4 pt-3 border-t border-[#E1ECF8] flex items-center justify-center gap-2 text-[11px] text-[#5B6B82]">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Prices verified on server at Razorpay checkout</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
