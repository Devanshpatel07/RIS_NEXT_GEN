import React from 'react';
import { Link } from 'react-router-dom';
import {
  Target,
  Users,
  Compass,
  CheckCircle2,
  Globe,
  ArrowRight,
  TrendingUp,
  Cpu,
  Globe2,
  PhoneCall,
  Laptop,
  ShieldCheck,
  Code2,
  HeartHandshake,
  Video,
  Clock,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import SectionHeading from '../components/SectionHeading';
import CTAButton from '../components/CTAButton';
import StatsCounter from '../components/StatsCounter';
import aboutHeroImg from '../assets/risnextgen-masterclass.jpg';

export default function About({ onOpenEnroll, onOpenCounselor }) {

  const milestones = [
    {
      year: '2021',
      badge: 'Founding Year',
      title: 'Inception & The 1st Cohort',
      desc: 'Founded by senior engineering practitioners with one mission: replace theoretical classroom lectures with hands-on production training.',
    },
    {
      year: '2022',
      badge: 'Scale & Trust',
      title: 'Expanding Mentor Pod & Hiring Network',
      desc: 'Introduced 1-on-1 personalized mentorship sessions with experienced engineers, administrators, and enterprise architects.',
    },
    {
      year: '2024',
      badge: 'Remote-First Transformation',
      title: '100% Online Ecosystem & Core-to-Advanced Tracks',
      desc: 'Transitioned to a modern 100% remote-first learning model, democratizing quality IT training across cities and for non-IT career switchers.',
    },
    {
      year: '2026',
      badge: 'Today & Beyond',
      title: '500+ Learners, 50+ Industry Experts & 10+ Hiring Partners',
      desc: 'Growing as a practical career accelerator with structured live masterclasses at 6:00 PM IST, hands-on labs, and Mission RIS.',
    },
  ];

  const values = [
    {
      icon: Code2,
      title: 'Production Labs Over Rote Theory',
      desc: 'We do not teach from outdated slide decks. You configure real systems, write SQL queries, and ship clean code from Day 1.',
    },
    {
      icon: Users,
      title: 'Practitioner-Led Mentorship',
      desc: 'Our mentors are 50+ verified Industry Experts and Engineers who review your labs and code 1-on-1.',
    },
    {
      icon: TrendingUp,
      title: 'Dedicated Placement Support',
      desc: 'We focus on career readiness: resume tailoring, technical mock drills, and hiring partner introductions.',
    },
    {
      icon: ShieldCheck,
      title: 'Integrity & Transparency',
      desc: 'No fake promises or inflated claims. We deliver real skills, transparent tuition with flat 33% scholarships, and genuine mentorship.',
    },
    {
      icon: Globe2,
      title: 'Active Learner Community',
      desc: 'Join an active network of 500+ ambitious developers, administrators, and career switchers in live cohorts.',
    },
    {
      icon: HeartHandshake,
      title: 'Accessible Opportunity',
      desc: 'Beginner-friendly Core → Advanced tracks, weekend cohorts, and flat 33% scholarships open tech careers to everyone.',
    },
  ];

  const comparisonItems = [
    {
      feature: 'Curriculum Updates',
      college: 'Outdated, changed once every 5–8 years',
      ris: 'Refreshed quarterly with active industry practitioners',
    },
    {
      feature: 'Instructor Pedigree',
      college: 'Academic theory without live enterprise operations',
      ris: 'Senior Engineers, DBAs & Architects actively building systems',
    },
    {
      feature: 'Hands-on Capstones',
      college: 'Generic toy assignments & rote memorization',
      ris: 'Real OS labs, MySQL tuning, Java/C++ apps & PowerShell automation',
    },
    {
      feature: '1-on-1 Code Reviews',
      college: 'Non-existent or automated multiple-choice tests',
      ris: 'Weekly human code & troubleshooting reviews by mentors',
    },
    {
      feature: 'Placement Support',
      college: 'Generic job board listings',
      ris: 'Dedicated mock interviews & referrals across 10+ hiring partners',
    },
    {
      feature: 'Non-IT Accessibility',
      college: 'Assumes prior CS background',
      ris: 'Non-IT Course foundation roadmap built for any background',
    },
  ];

  return (
    <div className="overflow-hidden">
      <SeoHead
        title="About Us & Mission RIS"
        description="Learn about RIS NextGen, our 50+ industry experts, 100% online live training model, and Mission RIS empowering job-ready IT talent with dedicated placement support."
        path="/about"
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-28 bg-gradient-to-b from-[#EAF5FF]/90 via-white to-white">
        <div className="tech-grid-pattern absolute inset-0 opacity-45 pointer-events-none" />
        <div className="absolute -top-12 right-0 w-96 h-96 bg-[#00A8F0]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-36 -left-12 w-72 h-72 bg-[#1565C0]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5B6B82] mb-6">
            <Link to="/" className="hover:text-[#0B3A8C] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#0B3A8C]">About Us</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#00A8F0]/35 text-[#0B3A8C] text-xs font-semibold tracking-wider uppercase mb-5 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#00A8F0] animate-pulse" />
                <span>Our Story &amp; Mission</span>
              </div>

              <h1 className="font-['Plus_Jakarta_Sans'] font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] text-[#0A1A33] tracking-tight leading-[1.08] mb-5">
                Bridging Academia &amp; High-Growth Tech{' '}
                <span className="bg-gradient-to-r from-[#0B3A8C] via-[#1565C0] to-[#00A8F0] bg-clip-text text-transparent">
                  Through Live Engineering
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#5B6B82] leading-relaxed mb-7 max-w-2xl">
                RIS NextGen was founded with a singular conviction: textbook theory alone cannot prepare talent for modern IT teams. We connect ambitious learners — including non-IT professionals — directly with industry practitioners to master enterprise systems, databases, programming, and cloud security.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/90 border border-slate-200/80 shadow-xs">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-700" />
                  </div>
                  <span className="text-sm font-semibold text-[#0A1A33]">100% Live Cohorts &amp; Recordings</span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/90 border border-slate-200/80 shadow-xs">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-700" />
                  </div>
                  <span className="text-sm font-semibold text-[#0A1A33]">50+ Verified Industry Experts</span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/90 border border-slate-200/80 shadow-xs">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-700" />
                  </div>
                  <span className="text-sm font-semibold text-[#0A1A33]">10+ Verified Hiring Partners</span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/90 border border-slate-200/80 shadow-xs">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-700" />
                  </div>
                  <span className="text-sm font-semibold text-[#0A1A33]">500+ Active Dedicated Learners</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <CTAButton to="/courses" size="lg" icon={ArrowRight} iconPosition="right">
                  Explore Programs
                </CTAButton>

                <CTAButton
                  variant="outline"
                  size="lg"
                  icon={PhoneCall}
                  iconPosition="left"
                  onClick={() => onOpenCounselor?.()}
                >
                  Talk to a Counselor
                </CTAButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#D8E8F8] bg-[#0A1A33] aspect-[16/10] sm:aspect-[16/9]">
                <img
                  src={aboutHeroImg}
                  alt="RIS NextGen engineers and learners collaborating in a live engineering cohort workspace"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A33]/75 via-transparent to-[#0A1A33]/25 pointer-events-none" />

                <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2 z-10">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A1A33]/80 backdrop-blur-md border border-white/20 text-[11px] font-bold uppercase tracking-widest text-[#7DD3FC]">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Inside Every Live Cohort
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0A1A33]/80 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-white">
                    <Clock className="w-3.5 h-3.5 text-[#7DD3FC]" />
                    Live 6:00 PM IST
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <StatsCounter />

      {/* 3. EXISTING MISSION, VISION & PEDAGOGY */}
      <section className="py-20 md:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="FOUNDATION & PURPOSE"
            title="The Vision Propelling"
            gradientWord="RIS NextGen"
            subtitle="We exist to solve the greatest disconnect in technology education: preparing learners for how IT systems are actually built, administered, and scaled."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-3xl p-8 bg-gradient-to-b from-[#EAF5FF]/60 to-white border border-[#D8E8F8] hover:shadow-xl hover:shadow-[#0B3A8C]/5 transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-[#0B3A8C] text-white flex items-center justify-center mb-6 shadow-md shadow-[#0B3A8C]/20 group-hover:scale-110 transition-transform">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0A1A33] mb-3">Our Mission</h3>
              <p className="text-sm sm:text-base text-[#5B6B82] leading-relaxed">
                To democratize practical, industry-ready IT education by connecting students and career switchers directly with working practitioners.
              </p>
            </div>

            <div className="rounded-3xl p-8 bg-gradient-to-b from-[#EAF5FF]/60 to-white border border-[#D8E8F8] hover:shadow-xl hover:shadow-[#0B3A8C]/5 transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-[#1565C0] text-white flex items-center justify-center mb-6 shadow-md shadow-[#1565C0]/20 group-hover:scale-110 transition-transform">
                <Compass className="w-7 h-7" />
              </div>
              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0A1A33] mb-3">Our Vision</h3>
              <p className="text-sm sm:text-base text-[#5B6B82] leading-relaxed">
                To be the most trusted, hands-on career launchpad empowering learners from any academic background into sustainable technology roles.
              </p>
            </div>

            <div className="rounded-3xl p-8 bg-gradient-to-b from-[#EAF5FF]/60 to-white border border-[#D8E8F8] hover:shadow-xl hover:shadow-[#0B3A8C]/5 transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-[#0077B6] text-white flex items-center justify-center mb-6 shadow-md shadow-[#0077B6]/20 group-hover:scale-110 transition-transform">
                <Cpu className="w-7 h-7" />
              </div>
              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0A1A33] mb-3">Our Pedagogy</h3>
              <p className="text-sm sm:text-base text-[#5B6B82] leading-relaxed">
                Learn by doing. Every cohort centers around real lab exercises, troubleshooting scenarios, database queries, and mentor-reviewed capstones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE VALUES */}
      <section className="py-20 md:py-28 bg-[#F8FBFE] border-y border-[#E1ECF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="WHAT WE STAND FOR"
            title="The Principles That Guide"
            gradientWord="Every Decision"
            subtitle="Education requires integrity, rigor, and transparency. Here are the pillars of our academy."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-7 rounded-2xl border border-[#D8E8F8] hover:border-[#1565C0] hover:shadow-lg transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#EAF5FF] text-[#0B3A8C] group-hover:bg-gradient-to-r group-hover:from-[#0B3A8C] group-hover:to-[#1565C0] group-hover:text-white flex items-center justify-center mb-5 transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-[#0A1A33] mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-[#5B6B82] leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. JOURNEY & TIMELINE */}
      <section className="py-20 md:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Journey of"
            gradientWord="Impact"
            subtitle="From an initial practitioner-led cohort to a remote-first technology academy."
          />

          <div className="relative mt-12 max-w-4xl mx-auto">
            <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#0B3A8C] via-[#1565C0] to-[#00A8F0] -translate-x-1/2" />

            <div className="space-y-10 sm:space-y-12">
              {milestones.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={idx}
                    className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''
                      } gap-6 md:gap-12`}
                  >
                    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-4 border-[#00A8F0] shadow-md items-center justify-center z-10">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#0B3A8C]" />
                    </div>

                    <div className="w-full md:w-1/2">
                      <div className="bg-[#EAF5FF]/40 hover:bg-white p-6 sm:p-8 rounded-3xl border border-[#D8E8F8] hover:border-[#1565C0]/40 hover:shadow-xl transition-all">
                        <div className="flex items-center justify-between gap-4 mb-3">
                          <span className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl sm:text-4xl text-[#0B3A8C]">
                            {item.year}
                          </span>
                          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white border border-[#1565C0]/30 text-[#0B3A8C]">
                            {item.badge}
                          </span>
                        </div>
                        <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-[#0A1A33] mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#5B6B82] leading-relaxed">{item.desc}</p>
                      </div>
                    </div>

                    <div className="hidden md:block w-1/2" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. COMPARISON MATRIX */}
      <section className="py-20 md:py-28 bg-[#07152A] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge="BENCHMARK OF EXCELLENCE"
            title="How RIS NextGen Outclasses"
            gradientWord="Traditional Education"
            subtitle="Compare passive rote learning with practical live mentorship."
            isDark
          />

          <div className="overflow-x-auto mt-10">
            <table className="w-full border-collapse text-left min-w-[640px]">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-4 px-6 text-sm font-bold uppercase tracking-wider text-blue-200">
                    Dimension
                  </th>
                  <th className="py-4 px-6 text-sm font-bold uppercase tracking-wider text-blue-200/75">
                    Traditional Colleges &amp; Generic MOOCs
                  </th>
                  <th className="py-4 px-6 text-sm font-bold uppercase tracking-wider text-cyan-300 bg-white/5 rounded-t-2xl">
                    RIS NextGen Live Cohort
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {comparisonItems.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-6 font-['Plus_Jakarta_Sans'] font-bold text-lg text-white">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-sm text-blue-100/70">{row.college}</td>
                    <td className="py-4 px-6 text-sm text-emerald-300 font-medium bg-white/5">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0" />
                        <span>{row.ris}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. REMOTE-FIRST MODEL */}
      <section className="py-20 md:py-24 bg-[#F8FBFE] border-t border-[#E1ECF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="100% REMOTE-FIRST STARTUP"
            title="Our Remote-First Working &"
            gradientWord="Virtual Learning Model"
            subtitle="RIS NextGen is an online-first technology education organization. All cohorts, faculty, and learner communities operate 100% remotely."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 border border-[#D8E8F8] shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#EAF5FF] text-[#0B3A8C] flex items-center justify-center shrink-0">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-[#1565C0] uppercase tracking-wider block">
                      Location Status
                    </span>
                    <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0A1A33]">
                      Remote / Online
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-[#5B6B82] mb-6 leading-relaxed">
                  Join live cohorts from any city across India or globally without commuting or relocating.
                </p>
              </div>
              <ul className="space-y-2.5 text-xs text-[#0A1A33] pt-4 border-t border-[#E1ECF8]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Zero commuting or relocation expense</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Equal access to premier tech mentors</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-[#1565C0]/40 shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0B3A8C] text-white flex items-center justify-center shrink-0">
                    <Laptop className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-[#0B3A8C] uppercase tracking-wider block">
                      Company Operation
                    </span>
                    <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0A1A33]">
                      100% Remote
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-[#5B6B82] mb-6 leading-relaxed">
                  Our 50+ Industry Experts, academic advisors, and support staff mentor 100% remotely.
                </p>
              </div>
              <ul className="space-y-2.5 text-xs text-[#0A1A33] pt-4 border-t border-[#E1ECF8]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>1-on-1 virtual code reviews &amp; lab feedback</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Dedicated digital doubt resolution channels</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-[#D8E8F8] shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#EAF5FF] text-[#0B3A8C] flex items-center justify-center shrink-0">
                    <Video className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-[#1565C0] uppercase tracking-wider block">
                      Delivery Method
                    </span>
                    <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0A1A33]">
                      Training Mode: Online
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-[#5B6B82] mb-6 leading-relaxed">
                  Interactive cohorts delivered online with evening sessions at 6:00 PM IST and weekend options.
                </p>
              </div>
              <ul className="space-y-2.5 text-xs text-[#0A1A33] pt-4 border-t border-[#E1ECF8]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>HD recorded sessions available</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Interactive coding labs &amp; capstones</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA BANNER */}
      <section className="py-20 bg-gradient-to-r from-[#0B3A8C] via-[#1565C0] to-[#0077B6] text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4">
            Ready to Accelerate Your Career with Industry Practitioners?
          </h2>
          <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto mb-8 leading-relaxed">
            Connect with our academic advisors or try a free live demo class before choosing your cohort.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <CTAButton
              variant="white"
              size="lg"
              onClick={() => onOpenEnroll?.()}
              icon={ArrowRight}
              iconPosition="right"
            >
              Enroll in Upcoming Cohort
            </CTAButton>
            <CTAButton
              variant="outline"
              size="lg"
              to="/contact"
              className="border-white bg-transparent text-white hover:bg-white hover:text-[#0B3A8C]"
            >
              Contact Admissions Desk
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
