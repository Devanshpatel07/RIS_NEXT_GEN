import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowUpRight, CheckCircle2, ShoppingCart, Check } from 'lucide-react';
import { DISCOUNT_PERCENT, formatINR, getDiscountedPrice } from '../data/pricingConfig';
import { useCart } from '../context/useCart';
import fallbackCourseImg from '../assets/risnextgen-masterclass.jpg';

export default function CourseCard({ course, onEnroll, showPrice = true }) {
  const {
    id,
    slug,
    title,
    category,
    description,
    duration,
    mode,
    level,
    originalPrice,
    oldPrice,
    badge,
    toolsCovered,
    skills,
    image,
    nextBatch,
    registrationStatus,
  } = course;

  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(id);

  const basePrice = originalPrice ?? oldPrice ?? 0;
  const discountedPrice = getDiscountedPrice(basePrice);
  const displaySkills = toolsCovered || skills || [];
  const coursePath = `/courses/${slug || id}`;

  return (
    <article className="group relative flex flex-col bg-white rounded-2xl border border-[#D8E8F8] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#1565C0]/15 hover:border-[#00A8F0]/60 overflow-hidden">
      {/* Top Gradient Border Line */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#0B3A8C] via-[#1565C0] to-[#00A8F0] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

      {/* Thumbnail Container */}
      <Link to={coursePath} className="relative aspect-video w-full overflow-hidden bg-slate-100 block">
        <img
          src={image || fallbackCourseImg}
          alt={title}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = fallbackCourseImg;
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A33]/80 via-transparent to-black/25" />

        {/* Program Badge + Flat Discount Badge */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          {badge && (
            <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#0B3A8C] text-white shadow-xs">
              {badge}
            </span>
          )}
          <span className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-emerald-600 text-white shadow-xs">
            {`${DISCOUNT_PERCENT}% OFF`}
          </span>
        </div>

        {/* Category Pill */}
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/95 text-[#0B3A8C] shadow-xs">
          {category}
        </div>

        {/* Mode & Duration Bottom Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-medium gap-2">
          <div className="flex items-center gap-1.5 bg-black/55 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 truncate">
            <span className="w-2 h-2 rounded-full bg-[#00A8F0] shrink-0" />
            <span className="truncate">{mode}</span>
          </div>

          <div className="flex items-center gap-1 bg-black/55 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 shrink-0">
            <Clock className="w-3.5 h-3.5 text-[#00A8F0]" />
            <span>{duration}</span>
          </div>
        </div>
      </Link>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        {/* Status & Level Row */}
        <div className="flex items-center justify-between gap-2 text-xs mb-2.5">
          <div className="flex items-center gap-1.5 font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
            <span>{registrationStatus || 'Registration Open'}</span>
          </div>

          <span className="text-[11px] font-semibold text-[#5B6B82] bg-slate-100 px-2 py-0.5 rounded-md">
            {level || 'Core → Advanced'}
          </span>
        </div>

        {/* Course Title */}
        <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-[#0A1A33] group-hover:text-[#1565C0] transition-colors leading-snug line-clamp-2 mb-2">
          <Link to={coursePath} className="focus:outline-none focus-visible:underline">
            {title}
          </Link>
        </h3>

        {/* Description */}
        <p className="text-sm text-[#5B6B82] line-clamp-2 leading-relaxed mb-4">
          {description}
        </p>

        {/* Key Tools / Skills */}
        {displaySkills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {displaySkills.slice(0, 3).map((skill, index) => (
              <span
                key={index}
                className="inline-flex items-center text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#EAF5FF] text-[#0B3A8C] border border-[#CDE3FB]"
              >
                {skill}
              </span>
            ))}
            {displaySkills.length > 3 && (
              <span className="text-[11px] font-medium px-1.5 py-0.5 text-[#5B6B82]">
                +{displaySkills.length - 3} more
              </span>
            )}
          </div>
        )}

        {/* Live Session Timing Pill */}
        {nextBatch && (
          <div className="text-[11px] text-[#0B3A8C] bg-[#EAF5FF]/70 px-2.5 py-1 rounded-md mb-4 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-xs bg-[#1565C0]" />
            <span className="font-medium">{nextBatch}</span>
          </div>
        )}

        {/* Pricing and Action Buttons */}
        <div className="mt-auto pt-4 border-t border-[#E1ECF8]">
          {showPrice && basePrice > 0 && (
            <div className="flex items-baseline justify-between mb-4">
              <div className="flex items-baseline gap-2">
                <span className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl text-[#0A1A33]">
                  {formatINR(discountedPrice)}
                </span>
                <span className="text-xs text-[#5B6B82] line-through">
                  {formatINR(basePrice)}
                </span>
              </div>

              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                {`${DISCOUNT_PERCENT}% OFF`}
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <Link
              to={coursePath}
              className="px-3 py-2.5 rounded-xl border border-[#D8E8F8] text-xs font-semibold text-[#0B3A8C] hover:bg-[#EAF5FF] hover:border-[#1565C0]/40 transition-all text-center flex items-center justify-center gap-1"
            >
              <span>View Details</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#1565C0]" />
            </Link>

            {inCart ? (
              <Link
                to="/cart"
                className="px-3 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Go to Cart</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => addToCart(course)}
                className="px-3 py-2.5 rounded-xl text-white bg-gradient-to-r from-[#0B3A8C] via-[#1565C0] to-[#00A8F0] hover:from-[#082a66] hover:to-[#0090cf] text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </button>
            )}
          </div>

          {onEnroll && (
            <button
              type="button"
              onClick={() => onEnroll(course)}
              className="mt-2 w-full text-center text-[11px] font-semibold text-[#0B3A8C] hover:text-[#1565C0] hover:underline py-1 cursor-pointer"
            >
              Or Reserve Cohort Seat &rarr;
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
