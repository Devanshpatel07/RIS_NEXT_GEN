import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  ChevronRight,
  GraduationCap,
  Users,
  Award,
  RotateCcw,
} from 'lucide-react';
import { courses, COURSE_CATEGORIES } from '../data/courses';
import { DISCOUNT_PERCENT } from '../data/pricingConfig';
import SeoHead from '../components/SeoHead';
import CourseCard from '../components/CourseCard';
import SectionHeading from '../components/SectionHeading';
import CTAButton from '../components/CTAButton';
import FaqAccordion from '../components/FaqAccordion';
import LeadForm from '../components/LeadForm';
import { buildCoursesCatalogJsonLd } from '../utils/seo';

export default function Courses({ onOpenEnroll, onOpenCounselor }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const selectedCategory =
    categoryParam && COURSE_CATEGORIES.some((c) => c.toLowerCase() === categoryParam.toLowerCase())
      ? COURSE_CATEGORIES.find((c) => c.toLowerCase() === categoryParam.toLowerCase())
      : 'All';

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('sequence');

  const filteredCourses = useMemo(() => {
    return courses
      .filter((course) => {
        const matchesCategory =
          selectedCategory === 'All' ||
          course.category.toLowerCase() === selectedCategory.toLowerCase();

        const query = searchQuery.trim().toLowerCase();
        const matchesSearch =
          query === '' ||
          course.title.toLowerCase().includes(query) ||
          course.description.toLowerCase().includes(query) ||
          course.category.toLowerCase().includes(query) ||
          (course.toolsCovered &&
            course.toolsCovered.some((s) => s.toLowerCase().includes(query)));

        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'sequence') return 0;
        if (sortBy === 'newest') return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return 0;
      });
  }, [searchQuery, selectedCategory, sortBy]);

  // Use replace: true so filter clicks never stack history entries and trap mobile Back button
  const handleCategoryChange = (cat) => {
    if (cat === 'All') {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('category');
      setSearchParams(nextParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSortBy('sequence');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50/50">
      <SeoHead
        title="Explore IT Courses (33% OFF)"
        description="Browse live online courses in Windows, Linux, Java, C++, MySQL, PowerShell, Cybersecurity & AI/ML with 33% OFF, free demo & placement support."
        keywords="IT courses online, Windows administration, Linux administration, Java Core to Advanced, C++, MySQL, PowerShell, Cybersecurity, AI/ML, RIS NextGen"
        path="/courses"
        jsonLd={buildCoursesCatalogJsonLd(courses)}
      />

      {/* 1. PAGE HEADER & BREADCRUMB */}
      <section className="bg-gradient-to-b from-[#EAF5FF] via-[#EAF5FF]/60 to-transparent pt-10 pb-12 border-b border-[#D8E8F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-[#5B6B82] mb-4">
            <Link to="/" className="hover:text-[#0B3A8C] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#1565C0]" />
            <span className="text-[#0B3A8C] font-bold">Courses</span>
            {selectedCategory !== 'All' && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-[#1565C0]" />
                <span className="text-[#1565C0]">{selectedCategory}</span>
              </>
            )}
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold mb-3">
                <span>Flat {DISCOUNT_PERCENT}% Scholarship Applied on Every Course</span>
              </div>
              <h1 className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0A1A33] tracking-tight">
                Explore Our{' '}
                <span className="bg-gradient-to-r from-[#0B3A8C] via-[#1565C0] to-[#00A8F0] bg-clip-text text-transparent">
                  Next-Gen Courses
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#5B6B82] max-w-xl mt-2 leading-relaxed">
                Elevate your engineering capabilities with live interactive mentorship, hands-on Core → Advanced labs, and dedicated placement support.
              </p>
            </div>

            <div className="w-full md:w-80 lg:w-96">
              <div className="relative">
                <Search className="w-4 h-4 text-[#5B6B82] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  aria-label="Search courses by topic, skill, or role"
                  placeholder="Search (e.g. Java, Linux, MySQL, PowerShell)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-14 py-3 rounded-2xl bg-white border border-[#D8E8F8] shadow-xs text-sm text-[#0A1A33] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1565C0] focus:border-transparent transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#5B6B82] hover:text-[#0B3A8C] cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FILTER & SORT STRIP */}
      <section className="sticky top-16 sm:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-[#E1ECF8] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              {COURSE_CATEGORIES.map((cat) => {
                const isActive = selectedCategory.toLowerCase() === cat.toLowerCase();
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${isActive
                      ? 'bg-gradient-to-r from-[#0B3A8C] to-[#1565C0] text-white shadow-sm shadow-[#0B3A8C]/20'
                      : 'bg-slate-100 text-[#5B6B82] hover:bg-[#EAF5FF] hover:text-[#0B3A8C]'
                      }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between lg:justify-end gap-3 shrink-0">
              <span className="text-xs text-[#5B6B82] font-medium hidden sm:inline-block">
                Showing <strong className="text-[#0A1A33]">{filteredCourses.length}</strong> programs
              </span>

              <div className="flex items-center gap-2 text-xs font-semibold text-[#0A1A33]">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#1565C0]" />
                <label htmlFor="courses-sort-select">Sort by:</label>
                <select
                  id="courses-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-[#D8E8F8] bg-white text-xs font-semibold text-[#0A1A33] focus:ring-2 focus:ring-[#1565C0] focus:outline-none cursor-pointer"
                >
                  <option value="sequence">Recommended Sequence</option>
                  <option value="newest">Featured Cohorts</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COURSE GRID */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  showPrice
                  onEnroll={(c) => onOpenEnroll && onOpenEnroll(c)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 bg-white rounded-3xl border border-[#D8E8F8] shadow-sm max-w-lg mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-[#EAF5FF] text-[#0B3A8C] mx-auto flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-[#1565C0]" />
              </div>
              <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0A1A33] mb-2">
                No courses matched your search
              </h2>
              <p className="text-sm text-[#5B6B82] mb-6">
                Try searching with different keywords, or reset your filters to view all available cohorts.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-[#EAF5FF] text-[#0B3A8C] hover:bg-[#d5ebfe] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset All Filters</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. COUNSELLOR CALLBACK & DEMO REQUEST SECTION */}
      <section id="free-demo" className="py-16 md:py-24 bg-[#EAF5FF]/60 border-b border-[#D8E8F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#D8E8F8] shadow-xl shadow-[#0B3A8C]/5 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-[#00A8F0]/10 to-transparent pointer-events-none rounded-bl-full" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EAF5FF] border border-[#CBE5FC] text-xs font-bold text-[#0B3A8C] mb-4">
                  <PhoneCall className="w-3.5 h-3.5 text-[#1565C0]" />
                  <span>Free Career Advisory</span>
                </div>

                <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-3xl sm:text-4xl text-[#0A1A33] leading-tight mb-4">
                  Not Sure Which Course Fits Your Career Ambition?
                </h2>

                <p className="text-sm sm:text-base text-[#5B6B82] leading-relaxed mb-6">
                  Every career journey is unique. Schedule a 1-on-1 discussion with our senior academic counsellors who evaluate your background, target roles, and recommend the right learning roadmap.
                </p>

                <div className="space-y-3 text-xs sm:text-sm font-medium text-[#0A1A33]">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1565C0]" />
                    <span>In-depth review of your current CV and background</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1565C0]" />
                    <span>Clear roadmap comparison for IT &amp; Non-IT beginners</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1565C0]" />
                    <span>Zero pressure, 100% objective mentorship advice</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-[#EAF5FF]/40 rounded-2xl p-6 sm:p-8 border border-[#CDE3FB]">
                  <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0B3A8C] mb-1">
                    Book a Free 1-on-1 Counselling Call
                  </h3>
                  <p className="text-xs text-[#5B6B82] mb-5">
                    We&apos;ll reach out within 30 minutes to understand your career goals.
                  </p>

                  <LeadForm variant="light" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY LEARN WITH US */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="The RIS Difference"
            title="What Sets RIS NextGen"
            gradientWord="Apart"
            subtitle="Built from the ground up for outcomes that matter: skill mastery, production competence, and dedicated placement support."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-50 border border-[#D8E8F8] hover:border-[#1565C0]/40 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#EAF5FF] text-[#0B3A8C] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <GraduationCap className="w-6 h-6 text-[#1565C0]" />
              </div>
              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-[#0A1A33] mb-2">
                Curriculum Designed by Tech Leads
              </h3>
              <p className="text-sm text-[#5B6B82] leading-relaxed">
                Our Core to Advanced syllabi are built by senior engineers and administrators to mirror real production workflows.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-[#D8E8F8] hover:border-[#1565C0]/40 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#EAF5FF] text-[#0B3A8C] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Users className="w-6 h-6 text-[#1565C0]" />
              </div>
              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-[#0A1A33] mb-2">
                1-on-1 Code &amp; Lab Reviews
              </h3>
              <p className="text-sm text-[#5B6B82] leading-relaxed">
                Receive direct feedback on your scripts, SQL queries, system troubleshooting, and application code from 50+ industry experts.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-[#D8E8F8] hover:border-[#1565C0]/40 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#EAF5FF] text-[#0B3A8C] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Award className="w-6 h-6 text-[#0B3A8C]" />
              </div>
              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-[#0A1A33] mb-2">
                Dedicated Placement Support
              </h3>
              <p className="text-sm text-[#5B6B82] leading-relaxed">
                From mock technical interviews and resume refinement to referrals across our 10+ corporate hiring partners, we support you every step.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="py-16 md:py-20 bg-[#EAF5FF]/30 border-t border-[#D8E8F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Common Inquiries"
            title="Questions About Our"
            gradientWord="Courses & Admission"
            subtitle="Find quick answers regarding batch schedules, prerequisites, certificates, and online live training."
          />

          <FaqAccordion />
        </div>
      </section>

      {/* 8. FULL-WIDTH CTA BANNER */}
      <section className="relative py-20 bg-gradient-to-r from-[#0B3A8C] via-[#1565C0] to-[#0077B6] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">


          <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Accelerate Your Career with RIS NextGen Today
          </h2>

          <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto mb-8 leading-relaxed">
            Enroll with a flat {DISCOUNT_PERCENT}%  discount or start by booking a free live demo class.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <CTAButton
              variant="white"
              size="lg"
              onClick={() => onOpenEnroll && onOpenEnroll()}
              icon={ArrowRight}
              iconPosition="right"
            >
              Enroll in a Cohort
            </CTAButton>

            <CTAButton
              variant="outline"
              size="lg"
              onClick={() => onOpenCounselor && onOpenCounselor()}
              className="border-white bg-transparent text-white hover:bg-white hover:text-[#0B3A8C]"
              icon={PhoneCall}
              iconPosition="left"
            >
              Talk to a Counsellor
            </CTAButton>

            <CTAButton
              variant="ghost"
              size="lg"
              to="/contact"
              className="text-white hover:bg-white/10 hover:text-white"
            >
              Contact Us
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
