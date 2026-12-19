import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Clock,
  Video,
  CheckCircle2,
  ShoppingCart,
  Check,
  ArrowRight,
  ChevronRight,
  Layers,
  Wrench,
  ShieldCheck,
  Play,
} from 'lucide-react';
import { findCourseByIdOrSlug } from '../data/courses';
import { DISCOUNT_PERCENT, formatINR, getDiscountAmount, getDiscountedPrice } from '../data/pricingConfig';
import { useCart } from '../context/useCart';
import SeoHead from '../components/SeoHead';
import FreeDemoSection from '../components/FreeDemoSection';
import CTAButton from '../components/CTAButton';
import NotFound from './NotFound';
import fallbackCourseImg from '../assets/risnextgen-masterclass.jpg';
import {
  buildCanonicalUrl,
  buildCourseJsonLd,
  buildCourseKeywords,
  buildCourseMetaDescription,
} from '../utils/seo';

export default function CourseDetail({ onOpenEnroll }) {
  const { slug } = useParams();
  const course = findCourseByIdOrSlug(slug);
  const { addToCart, isInCart } = useCart();

  if (!course) {
    return <NotFound />;
  }

  const inCart = isInCart(course.id);
  const originalPrice = course.originalPrice ?? course.oldPrice ?? 0;
  const discountedPrice = getDiscountedPrice(originalPrice);
  const savings = getDiscountAmount(originalPrice);
  const tools = course.toolsCovered || course.skills || [];

  const courseCanonical = buildCanonicalUrl(`/courses/${course.slug}`);
  const courseKeywords = buildCourseKeywords(course);
  const courseMetaDesc = buildCourseMetaDescription(course);
  const courseJsonLd = buildCourseJsonLd(course, courseCanonical);

  return (
    <div className="bg-white">
      <SeoHead
        title={course.title}
        description={courseMetaDesc}
        keywords={courseKeywords}
        path={`/courses/${course.slug}`}
        jsonLd={courseJsonLd}
      />

      {/* 1. Hero Section */}
      <section className="relative pt-10 pb-16 md:pt-14 md:pb-20 bg-gradient-to-b from-[#EAF5FF] via-[#F8FBFE] to-white border-b border-[#D8E8F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5B6B82] mb-6">
            <Link to="/" className="hover:text-[#0B3A8C]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#1565C0]" />
            <Link to="/courses" className="hover:text-[#0B3A8C]">Courses</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#1565C0]" />
            <span className="text-[#0B3A8C] font-bold">{course.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Details */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#0B3A8C] text-white">
                  {course.category}
                </span>
                {course.badge && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-white border border-[#CDE3FB] text-[#0B3A8C]">
                    {course.badge}
                  </span>
                )}
                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-700 text-white">
                  {`${DISCOUNT_PERCENT}% OFF Scholarship Applied`}
                </span>
              </div>

              <h1 className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0A1A33] leading-tight">
                {course.title}
              </h1>

              <p className="text-base sm:text-lg text-[#5B6B82] leading-relaxed">
                {course.description}
              </p>

              <p className="text-sm text-[#475569] leading-relaxed bg-white/80 border border-[#D8E8F8] rounded-2xl p-4">
                <strong className="text-[#0B3A8C]">Course Focus &amp; Key Skills:</strong>{' '}
                Master {tools.join(', ')} with 100% live mentor-led {course.category.toLowerCase()} training, Core → Advanced hands-on lab projects, verifiable certification, and dedicated placement support.
              </p>

              {/* Metadata Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-white border border-[#D8E8F8]">
                  <span className="text-[11px] font-bold uppercase text-[#5B6B82] block">Duration</span>
                  <span className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#0A1A33] flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#1565C0]" />
                    {course.duration}
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white border border-[#D8E8F8]">
                  <span className="text-[11px] font-bold uppercase text-[#5B6B82] block">Level</span>
                  <span className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#0A1A33]">
                    {course.level}
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white border border-[#D8E8F8] col-span-2 sm:col-span-1">
                  <span className="text-[11px] font-bold uppercase text-[#5B6B82] block">Delivery Mode</span>
                  <span className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#0A1A33] flex items-center gap-1.5">
                    <Video className="w-4 h-4 text-[#1565C0]" />
                    Online Live (6 PM IST)
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => document.getElementById('course-free-demo')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-[#1565C0] text-[#0B3A8C] font-bold text-sm hover:bg-[#EAF5FF] transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Book Free Demo</span>
                </button>
                {onOpenEnroll && (
                  <button
                    type="button"
                    onClick={() => onOpenEnroll(course)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EAF5FF] text-[#0B3A8C] font-bold text-sm hover:bg-[#d6ebfd] transition-colors cursor-pointer"
                  >
                    <span>Reserve Cohort Seat</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Right Pricing & Add-to-Cart Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl border border-[#D8E8F8] shadow-xl overflow-hidden">
                <img
                  src={course.image || fallbackCourseImg}
                  alt={course.title}
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = fallbackCourseImg;
                  }}
                  className="w-full h-52 object-cover"
                />
                <div className="p-6 sm:p-7 space-y-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#5B6B82] block">
                        Cohort Tuition Fee
                      </span>
                      <div className="flex items-baseline gap-2.5 mt-1">
                        <span className="font-['Plus_Jakarta_Sans'] font-extrabold text-4xl text-[#0B3A8C]">
                          {formatINR(discountedPrice)}
                        </span>
                        <span className="text-base text-[#5B6B82] line-through">
                          {formatINR(originalPrice)}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-emerald-700">
                        You save {formatINR(savings)} ({DISCOUNT_PERCENT}% flat discount)
                      </span>
                    </div>

                    <span className="px-3 py-1 rounded-xl text-xs font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                      {`${DISCOUNT_PERCENT}% OFF`}
                    </span>
                  </div>

                  {inCart ? (
                    <div className="space-y-2.5">
                      <CTAButton to="/cart" variant="gradient" size="lg" fullWidth icon={ArrowRight}>
                        Added to Cart - Go to Cart
                      </CTAButton>
                      <p className="text-xs text-emerald-700 font-semibold flex items-center justify-center gap-1.5">
                        <Check className="w-4 h-4" />
                        <span>This course is in your cart</span>
                      </p>
                    </div>
                  ) : (
                    <CTAButton
                      type="button"
                      variant="gradient"
                      size="lg"
                      fullWidth
                      icon={ShoppingCart}
                      iconPosition="left"
                      onClick={() => addToCart(course)}
                    >
                      Add to Cart
                    </CTAButton>
                  )}

                  { }
                  <div
                    aria-disabled="true"
                    className="p-3 rounded-xl bg-slate-100 border border-dashed border-slate-300 text-xs text-slate-600 flex items-center justify-between gap-2 opacity-80"
                  >
                    <span className="font-semibold">Monthly Installments</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                      EMI Options – Coming Soon
                    </span>
                  </div>

                  <ul className="space-y-2 text-xs text-[#0A1A33] pt-3 border-t border-[#E1ECF8]">
                    <li className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>100% live mentor-led classes + HD recordings</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#1565C0] shrink-0" />
                      <span>Hands-on lab environments &amp; capstone review</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#1565C0] shrink-0" />
                      <span>Dedicated placement support &amp; mock interviews</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tools & Technologies Covered */}
      <section className="py-14 bg-white border-b border-[#E1ECF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-5">
            <Wrench className="w-5 h-5 text-[#0B3A8C]" />
            <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl sm:text-3xl text-[#0A1A33]">
              Tools &amp; Technologies Covered
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {tools.map((tool, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-xl bg-[#EAF5FF] border border-[#CDE3FB] text-sm font-semibold text-[#0B3A8C]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core -> Advanced Curriculum Modules */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-2">
            <Layers className="w-5 h-5 text-[#0B3A8C]" />
            <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl sm:text-3xl text-[#0A1A33]">
              Curriculum Modules ({course.level})
            </h2>
          </div>
          <p className="text-sm text-[#5B6B82] mb-8">
            Structured progression from core fundamentals to production-ready engineering labs.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(course.curriculum || []).map((mod, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-[#F8FBFE] border border-[#D8E8F8] hover:border-[#1565C0]/50 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#0B3A8C] text-white">
                    {mod.levelTag || `Module ${idx + 1}`}
                  </span>
                  <span className="text-xs font-semibold text-[#5B6B82]">
                    Phase 0{idx + 1}
                  </span>
                </div>
                <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-[#0A1A33] mb-3">
                  {mod.title}
                </h3>
                <ul className="space-y-2 text-sm text-[#5B6B82]">
                  {mod.topics.map((topic, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Free Demo Lesson Preview & Booking Form (Task 2) */}
      <FreeDemoSection
        initialCourseId={course.id}
        lockedCourse
        sectionId="course-free-demo"
        headingBadge="FREE LIVE DEMO CLASS"
        headingTitle={`Preview & Book a Free Demo for ${course.title}`}
      />
    </div>
  );
}
