import React from 'react';
import {
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  Users,
  Briefcase,
  Play,
  Calendar,
  Clock,
  Award,
  Video,
} from 'lucide-react';
import { courses, trainingSchedules } from '../data/courses';
import SeoHead from '../components/SeoHead';
import CourseCard from '../components/CourseCard';
import SectionHeading from '../components/SectionHeading';
import CTAButton from '../components/CTAButton';
import StatsCounter from '../components/StatsCounter';
import HiringPartnersSection from '../components/HiringPartnersSection';
import FaqAccordion from '../components/FaqAccordion';
import { buildOrganizationJsonLd } from '../utils/seo';

export default function Home({ onOpenEnroll, onOpenCounselor }) {
  const featuredCourses = courses.filter((c) => c.isFeatured).slice(0, 6);

  const howItWorksSteps = [
    {
      step: '01',
      title: 'Choose Your Specialization',
      description:
        'Select from Windows, Linux, Java, C++, MySQL, PowerShell, Cybersecurity, AI/ML, or Cloud tracks aligned with industry demand.',
    },
    {
      step: '02',
      title: 'Live Interactive Learning',
      description:
        'Attend weekday evening masterclasses at 6:00 PM IST or flexible weekend workshops led by 50+ Industry Experts.',
    },
    {
      step: '03',
      title: 'Build Production Projects',
      description:
        'Implement real-world labs, system scripts, and capstone projects reviewed directly by senior practitioners.',
    },
    {
      step: '04',
      title: 'Dedicated Placement Support',
      description:
        'Undergo structured mock interviews and connect with our 10+ Hiring Partners for career opportunities.',
    },
  ];

  return (
    <div className="overflow-hidden">
      <SeoHead path="/" jsonLd={buildOrganizationJsonLd()} />

      {/* 1. HERO SECTION */}
      <section className="relative pt-10 pb-20 md:pt-16 md:pb-32 bg-gradient-to-b from-[#EAF5FF]/80 via-white to-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00A8F0]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-40 left-0 w-72 h-72 bg-[#1565C0]/10 rounded-full blur-3xl pointer-events-none" />

        <div
          aria-hidden="true"
          className="absolute top-12 right-12 hidden lg:grid grid-cols-4 gap-2 opacity-25 pointer-events-none"
        >
          {[...Array(16)].map((_, i) => (
            <div key={i} className="w-2.5 h-2.5 rounded-xs bg-[#1565C0]" />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col items-start">


              <h1 className="font-['Plus_Jakarta_Sans'] font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#0A1A33] tracking-tight leading-[1.1] mb-6">
                Upgrade Your Skills.{' '}
                <span className="bg-gradient-to-r from-[#0B3A8C] via-[#1565C0] to-[#00A8F0] bg-clip-text text-transparent">
                  Build Your Next-Gen Career.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#5B6B82] leading-relaxed max-w-xl mb-8">
                Master high-impact IT, programming, database, and cloud skills through live interactive cohorts led by senior practitioners. Build real projects and launch your career with dedicated placement support.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-10">
                <CTAButton
                  to="/courses"
                  variant="gradient"
                  size="lg"
                  icon={ArrowRight}
                  iconPosition="right"
                >
                  Explore Courses
                </CTAButton>

                <CTAButton
                  variant="outline"
                  size="lg"
                  icon={PhoneCall}
                  iconPosition="left"
                  onClick={() => onOpenCounselor && onOpenCounselor()}
                >
                  Talk to a Counsellor
                </CTAButton>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-[#E1ECF8] text-xs font-semibold text-[#0A1A33]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1565C0]" />
                  <span>100% Live Cohorts</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1565C0]" />
                  <span>Flat 33% Scholarship Discount</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1565C0]" />
                  <span>Free Live Demo Available</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative rounded-3xl bg-white p-3 sm:p-4 shadow-2xl shadow-[#0B3A8C]/15 border border-[#D8E8F8] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
                    alt="Students collaborating and learning with live mentors"
                    className="w-full h-80 sm:h-96 object-cover rounded-2xl"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A33]/80 via-transparent to-transparent rounded-3xl" />

                  <div className="absolute bottom-6 left-6 right-6 text-white flex items-center justify-between">
                    <div>
                      <span className="text-xs text-blue-200 block uppercase tracking-wider font-semibold">
                        Live Session Time
                      </span>
                      <p className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-white">
                        Daily 6:00 PM IST Masterclass
                      </p>
                    </div>
                    <div
                      aria-hidden="true"
                      className="w-10 h-10 rounded-full bg-[#00A8F0] flex items-center justify-center text-[#0A1A33] shadow-lg"
                    >
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </div>
                  </div>
                </div>

                {/* Stat Card 1: 500+ Learners */}
                <div className="absolute -top-4 sm:-top-6 left-0 sm:-left-6 bg-white/95 backdrop-blur-md rounded-2xl p-2.5 sm:p-3.5 border border-[#D8E8F8] shadow-lg shadow-[#0B3A8C]/10 flex items-center gap-2.5 sm:gap-3 animate-float-slow z-10">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#EAF5FF] flex items-center justify-center text-[#0B3A8C]">
                    <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <span className="font-['Plus_Jakarta_Sans'] font-bold text-sm sm:text-lg text-[#0A1A33] block leading-none">
                      500+
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-semibold text-[#5B6B82]">
                      Active Learners
                    </span>
                  </div>
                </div>

                {/* Stat Card 2: 50+ Industry Experts */}
                <div className="absolute -top-4 right-0 sm:-right-4 bg-white/95 backdrop-blur-md rounded-2xl p-2.5 sm:p-3.5 border border-[#D8E8F8] shadow-lg shadow-[#0B3A8C]/10 flex items-center gap-2.5 sm:gap-3 animate-float-reverse z-10">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#EAF5FF] flex items-center justify-center text-[#0B3A8C]">
                    <Award className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <span className="font-['Plus_Jakarta_Sans'] font-bold text-sm sm:text-lg text-[#0A1A33] block leading-none">
                      50+
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-semibold text-[#5B6B82]">
                      Industry Experts
                    </span>
                  </div>
                </div>

                {/* Stat Card 3: 10+ Hiring Partners */}
                <div className="absolute -bottom-4 sm:-bottom-6 right-0 sm:-right-4 bg-white/95 backdrop-blur-md rounded-2xl p-2.5 sm:p-3.5 border border-[#D8E8F8] shadow-lg shadow-[#0B3A8C]/10 flex items-center gap-2.5 sm:gap-3 animate-float-slow z-10">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700">
                    <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <span className="font-['Plus_Jakarta_Sans'] font-bold text-sm sm:text-lg text-[#0A1A33] block leading-none">
                      10+
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-semibold text-[#5B6B82]">
                      Hiring Partners
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS & EXPERTS SECTION */}
      <StatsCounter />

      {/* 3. FEATURED COURSES SECTION */}
      <section className="py-20 md:py-28 bg-[#F8FBFE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="CURATED COHORTS"
            title="Explore Our Core"
            gradientWord="Specialization Programs"
            subtitle="From Core to Advanced systems, programming, databases, cybersecurity, and AI/ML — every course includes a flat 33% scholarship discount."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                showPrice
                onEnroll={(c) => onOpenEnroll && onOpenEnroll(c)}
              />
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <CTAButton
              to="/courses"
              variant="outline"
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
            >
              View All Courses &amp; Book Free Demo
            </CTAButton>
            <CTAButton to="/non-it-zero-to-hero" variant="gradient" size="lg">
              Non-IT Course
            </CTAButton>
          </div>
        </div>
      </section>

      {/* 4. TRAINING SCHEDULE & AVAILABILITY SECTION */}
      <section id="schedule" className="py-20 md:py-28 bg-white border-y border-[#E1ECF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="TRAINING SCHEDULE & AVAILABILITY"
            title="Flexible Learning Slots for"
            gradientWord="Professionals & Students"
            subtitle="Designed to adapt to college timetables and working schedules without friction."
          />

          <div className="max-w-4xl mx-auto mb-12 p-6 rounded-3xl bg-gradient-to-r from-[#0B3A8C] to-[#1565C0] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                <Video className="w-7 h-7 text-cyan-300" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-cyan-200 font-bold block">
                  Official Live-Session Timing
                </span>
                <h3 className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl sm:text-3xl text-white">
                  6:00 PM IST Sharp
                </h3>
                <p className="text-xs text-blue-100 mt-0.5">
                  Live interaction, real-time code reviews, and instant doubt clarification.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenCounselor && onOpenCounselor()}
              className="px-5 py-2.5 rounded-xl bg-white text-[#0B3A8C] text-xs font-bold hover:bg-[#EAF5FF] transition-all shrink-0 cursor-pointer shadow-md"
            >
              Verify Your Timezone
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="rounded-3xl p-8 border-2 border-[#D8E8F8] bg-[#F8FBFE] hover:border-[#1565C0] transition-all flex flex-col justify-between shadow-sm">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF5FF] text-[#0B3A8C] text-xs font-bold uppercase tracking-wider mb-4">
                  <Clock className="w-3.5 h-3.5 text-[#1565C0]" />
                  <span>Monday to Friday</span>
                </div>

                <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl sm:text-3xl text-[#0A1A33] mb-2">
                  {trainingSchedules.weekday.title}
                </h3>

                <div className="p-3 rounded-xl bg-white border border-[#D8E8F8] text-sm font-bold text-[#0B3A8C] mb-4">
                  {trainingSchedules.weekday.timings}
                </div>

                <p className="text-sm text-[#5B6B82] leading-relaxed mb-6">
                  {trainingSchedules.weekday.description}
                </p>

                <div className="space-y-3 mb-6">
                  {trainingSchedules.weekday.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs font-semibold text-[#0A1A33]">
                      <CheckCircle2 className="w-4 h-4 text-[#1565C0] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E1ECF8]">
                <CTAButton
                  variant="gradient"
                  size="md"
                  fullWidth
                  onClick={() => onOpenEnroll && onOpenEnroll()}
                >
                  Reserve Your Cohort Seat
                </CTAButton>
              </div>
            </div>

            <div className="rounded-3xl p-8 border-2 border-[#D8E8F8] bg-[#F8FBFE] hover:border-[#1565C0] transition-all flex flex-col justify-between shadow-sm">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-4">
                  <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Saturday &amp; Sunday</span>
                </div>

                <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl sm:text-3xl text-[#0A1A33] mb-2">
                  {trainingSchedules.weekend.title}
                </h3>

                <div className="p-3 rounded-xl bg-white border border-[#D8E8F8] text-sm font-bold text-emerald-800 mb-4">
                  {trainingSchedules.weekend.timings}
                </div>

                <p className="text-sm text-[#5B6B82] leading-relaxed mb-6">
                  {trainingSchedules.weekend.description}
                </p>

                <div className="space-y-3 mb-6">
                  {trainingSchedules.weekend.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs font-semibold text-[#0A1A33]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E1ECF8]">
                <CTAButton
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={() => onOpenEnroll && onOpenEnroll()}
                >
                  Reserve Your Cohort Seat
                </CTAButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section id="how-it-works" className="py-20 md:py-28 bg-[#F8FBFE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="STRUCTURED PATHWAY"
            title="Your 4-Step Journey to"
            gradientWord="Career Transformation"
            subtitle="A transparent methodology that takes you from fundamental concepts to production-grade mastery."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {howItWorksSteps.map((step, idx) => (
              <div
                key={idx}
                className="relative bg-white rounded-2xl p-6 sm:p-7 border border-[#D8E8F8] flex flex-col group hover:border-[#1565C0]/60 hover:shadow-lg transition-all"
              >
                <div className="font-['Plus_Jakarta_Sans'] font-extrabold text-4xl text-[#0B3A8C]/25 group-hover:text-[#1565C0] transition-colors mb-3">
                  {step.step}
                </div>

                <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-[#0A1A33] mb-2">
                  {step.title}
                </h3>

                <p className="text-sm text-[#5B6B82] leading-relaxed">{step.description}</p>

                {idx < 3 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-[#EAF5FF] border border-[#1565C0]/40 text-[#0B3A8C] text-xs font-bold items-center justify-center"
                  >
                    &rarr;
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. VERIFIED INDUSTRY HIRING PARTNERS (Task 7) */}
      <HiringPartnersSection id="partners" />

      {/* 7. FAQ ACCORDION */}
      <section id="faq" className="py-20 md:py-28 bg-[#F8FBFE] border-t border-[#D8E8F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="GOT QUESTIONS?"
            title="Frequently Asked"
            gradientWord="Questions"
            subtitle="Clear answers covering course availability, timings, weekday/weekend schedules, enrollment, LMS access, recorded sessions, mentorship, and certificates."
          />

          <FaqAccordion />
        </div>
      </section>
    </div>
  );
}
