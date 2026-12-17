import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Terminal,
  Rocket,
  Briefcase,
  Compass,
  Lightbulb,
  Globe,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import CTAButton from './CTAButton';

const journeyStages = [
  {
    step: '01',
    stage: 'Learn',
    title: 'Master Core Foundations',
    description:
      'Start from clear, jargon-free live classes led by senior engineers. Build rock-solid fundamentals across OS, databases, and programming without memorizing slides.',
    icon: BookOpen,
    accent: 'from-[#0B3A8C] to-[#1565C0]',
  },
  {
    step: '02',
    stage: 'Practice',
    title: 'Solve Real Lab Challenges',
    description:
      'Turn concepts into muscle memory through guided troubleshooting drills, SQL optimization tasks, scripting exercises, and live mentor doubt clearing.',
    icon: Terminal,
    accent: 'from-[#1565C0] to-[#0077B6]',
  },
  {
    step: '03',
    stage: 'Build',
    title: 'Ship Production Capstones',
    description:
      'Create enterprise-grade projects — automated IT runbooks, Java/C++ backends, MySQL schemas, or cloud security playbooks reviewed 1-on-1 by architects.',
    icon: Rocket,
    accent: 'from-[#0077B6] to-[#0082C8]',
  },
  {
    step: '04',
    stage: 'Get Hired',
    title: 'Step Into Tech Careers',
    description:
      'Sharpen your resume and GitHub portfolio through mock technical interviews and connect directly with our hiring partner pipeline.',
    icon: Briefcase,
    accent: 'from-[#0B3A8C] to-[#00A8F0]',
  },
];

const missionPillars = [
  {
    icon: Lightbulb,
    title: 'Ignited Minds, Bold Ambition',
    description:
      'Inspired by the timeless vision of empowering youth with scientific curiosity, resilience, and character to turn challenges into stepping stones.',
  },
  {
    icon: Terminal,
    title: 'Practical Skills Over Rote Theory',
    description:
      'Employers hire problem-solvers, not certificate collectors. Every module focuses on live terminal work, debugging, and real engineering workflows.',
  },
  {
    icon: Globe,
    title: 'Talent Exists Everywhere',
    description:
      'Whether you join from a metro city or a small town, a tech degree or a non-IT background, 100% online live mentoring brings top practitioners to your screen.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest Guidance & Placement Support',
    description:
      'No empty guarantees — just structured mentorship, transparent feedback, real projects, and dedicated placement preparation until you are interview-ready.',
  },
];

const missionCounters = [
  { id: 'experts', target: 50, suffix: '+', label: 'Industry Experts' },
  { id: 'learners', target: 500, suffix: '+', label: 'Active Learners' },
  { id: 'partners', target: 10, suffix: '+', label: 'Hiring Partners' },
  { id: 'labs', target: 100, suffix: '%', label: 'Hands-On Practical Focus' },
];

export default function MissionRisSection({ showPageLink = true }) {
  const [counts, setCounts] = useState(() => missionCounters.map((c) => c.target));
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  });
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    let timer = null;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          let step = 0;
          const totalSteps = 28;
          timer = setInterval(() => {
            step++;
            const progress = 1 - Math.pow(1 - step / totalSteps, 3);
            setCounts(missionCounters.map((c) => Math.max(1, Math.round(c.target * progress))));
            if (step >= totalSteps) {
              setCounts(missionCounters.map((c) => c.target));
              clearInterval(timer);
            }
          }, 35);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="mission-ris"
      className="py-20 md:py-28 bg-gradient-to-b from-[#07152A] via-[#0A2044] to-[#07152A] text-white relative overflow-hidden"
    >
      {/* Subtle tech grid & radial glow */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#00A8F0_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#00A8F0]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-1/4 w-80 h-80 bg-[#1565C0]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="Igniting Minds. Building"
          gradientWord="Job-Ready Talent for Everyone"
          subtitle="True opportunity should never be gated by your college degree, postcode, or starting point. Mission RIS exists to turn curiosity and discipline into lasting technology careers."
          isDark
        />

        {/* Tagline Callout */}
        <div
          className={`max-w-4xl mx-auto mb-14 rounded-3xl p-6 sm:p-8 bg-white/8 border border-white/15 backdrop-blur-md text-center transition-all duration-700 ${isVisible ? 'translate-y-0' : 'translate-y-2'
            }`}
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-300 mb-2">
            <Compass className="w-4 h-4" />
            <span>The Mission RIS Philosophy</span>
          </div>
          <p className="font-['Plus_Jakarta_Sans'] font-bold text-2xl sm:text-3xl text-white leading-snug mb-3">
            &ldquo;Be the catalyst of change: combine character, relentless curiosity, and hands-on engineering to unlock a career you are proud of.&rdquo;
          </p>
          <p className="text-sm sm:text-base text-blue-100/85 max-w-2xl mx-auto leading-relaxed">
            Inspired by Dr. A.P.J. Abdul Kalam&rsquo;s timeless belief in igniting young minds, Mission RIS bridges the divide between ambition and industry readiness  making practical IT mastery accessible to freshers, working professionals, and non-IT career switchers alike.
          </p>
        </div>
        {/* 4 Icon Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {missionPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/40 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/15 text-cyan-300 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-white mb-2">
                  {pillar.title}
                </h4>
                <p className="text-xs sm:text-sm text-blue-100/80 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <CTAButton to="/non-it-zero-to-hero" variant="white" size="lg" icon={ArrowRight}>
            Explore Non-IT Course
          </CTAButton>
          {showPageLink ? (
            <Link
              to="/mission-ris"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl border border-white/30 text-white text-sm font-bold hover:bg-white/10 transition-colors"
            >
              <span>Dedicated Mission RIS Page</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <CTAButton
              to="/courses#free-demo"
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-[#0B3A8C]"
            >
              Book a Free Demo
            </CTAButton>
          )}
        </div>
      </div>
    </section>
  );
}
