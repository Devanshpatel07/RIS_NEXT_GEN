import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, CheckCircle2, Clock, Video, ArrowRight, ShieldCheck, ShoppingCart } from 'lucide-react';
import { DISCOUNT_PERCENT, formatINR, getDiscountedPrice } from '../data/pricingConfig';
import { useCart } from '../context/useCart';
import CTAButton from './CTAButton';
import fallbackCourseImg from '../assets/risnextgen-masterclass.jpg';

export default function CourseDetailModal({ isOpen, onClose, course, onEnroll }) {
  const { addToCart, isInCart } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !course) return null;

  const {
    id,
    slug,
    title,
    category,
    description,
    duration,
    mode,
    originalPrice,
    oldPrice,
    toolsCovered,
    skills,
    curriculum,
    image,
    nextBatch,
    level,
  } = course;

  const basePrice = originalPrice ?? oldPrice ?? 0;
  const discountedPrice = getDiscountedPrice(basePrice);
  const displaySkills = toolsCovered || skills || [];
  const inCart = isInCart(id);

  const syllabusModules =
    curriculum && curriculum.length > 0
      ? curriculum.map((m) => ({
          title: m.title,
          desc: m.topics.join(' • '),
        }))
      : [
          {
            title: 'Module 1: Foundations & Core Concepts',
            desc: 'Deep-dive into mental models, core principles, and hands-on setup.',
          },
          {
            title: 'Module 2: Intermediate Implementation & Tooling',
            desc: 'Real-world workflows, performance tuning, and lab exercises.',
          },
          {
            title: 'Module 3: Advanced Production Architecture',
            desc: 'Enterprise security, troubleshooting, and real-world capstone.',
          },
        ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} Course Details`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1A33]/70 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-[#D8E8F8] overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="relative h-48 sm:h-56 w-full overflow-hidden shrink-0">
          <img
            src={image || fallbackCourseImg}
            alt={title}
            decoding="async"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = fallbackCourseImg;
            }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A33] via-[#0A1A33]/70 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close course details modal"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors z-10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute top-4 left-5 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#0B3A8C] text-white">
              {category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md text-white">
              {nextBatch}
            </span>
          </div>

          <div className="absolute bottom-4 left-5 right-5 text-white">
            <div className="flex flex-wrap items-center gap-3 text-xs mb-1.5 text-blue-200">
              <span className="flex items-center gap-1 font-semibold text-emerald-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Verified Curriculum &bull; {level || 'Core → Advanced'}
              </span>
              <span>&bull;</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#00A8F0]" />
                {duration}
              </span>
              <span>&bull;</span>
              <span className="flex items-center gap-1">
                <Video className="w-3.5 h-3.5 text-[#00A8F0]" />
                {mode}
              </span>
            </div>
            <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl sm:text-3xl leading-snug line-clamp-2">
              {title}
            </h3>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
          <div>
            <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#0A1A33] mb-2 uppercase tracking-wide">
              Course Overview
            </h4>
            <p className="text-sm sm:text-base text-[#5B6B82] leading-relaxed">
              {description}
            </p>
          </div>

          {displaySkills.length > 0 && (
            <div>
              <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-sm text-[#0A1A33] mb-2.5 uppercase tracking-wide">
                Tools &amp; Technologies Covered
              </h4>
              <div className="flex flex-wrap gap-2">
                {displaySkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#EAF5FF] text-[#0B3A8C] border border-[#CBE5FC]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div>
            <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-sm text-[#0A1A33] mb-3 uppercase tracking-wide">
              Curriculum Modules
            </h4>
            <div className="space-y-2.5">
              {syllabusModules.map((mod, idx) => (
                <div key={idx} className="p-3.5 rounded-xl border border-[#D8E8F8] bg-slate-50/60">
                  <div className="font-['Plus_Jakarta_Sans'] font-bold text-sm sm:text-base text-[#0B3A8C] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1565C0] shrink-0" />
                    <span>{mod.title}</span>
                  </div>
                  <p className="text-xs text-[#5B6B82] mt-1">{mod.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-5 sm:p-6 bg-[#EAF5FF] border-t border-[#CBE5FC] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs text-[#5B6B82] block">Program Tuition</span>
            <div className="flex items-baseline gap-2">
              <span className="font-['Plus_Jakarta_Sans'] font-bold text-3xl text-[#0B3A8C]">
                {formatINR(discountedPrice)}
              </span>
              {basePrice > 0 && (
                <span className="text-sm text-[#5B6B82] line-through">
                  {formatINR(basePrice)}
                </span>
              )}
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md ml-1">
                {DISCOUNT_PERCENT}% OFF
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto justify-end">
            <Link
              to={`/courses/${slug || id}`}
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-[#D8E8F8] bg-white text-xs font-bold text-[#0B3A8C] hover:bg-slate-50"
            >
              Full Course Page
            </Link>
            {inCart ? (
              <CTAButton to="/cart" onClick={onClose} variant="gradient" size="md" icon={ArrowRight}>
                Go to Cart
              </CTAButton>
            ) : (
              <CTAButton
                variant="gradient"
                size="md"
                icon={ShoppingCart}
                iconPosition="left"
                onClick={() => {
                  addToCart(course);
                  onClose();
                  if (onEnroll) onEnroll(course);
                }}
              >
                Add &amp; Enroll
              </CTAButton>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
