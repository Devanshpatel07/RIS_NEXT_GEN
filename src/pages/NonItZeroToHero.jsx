import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  BookOpen,
  GraduationCap,
  Clock,
  RefreshCw,
  Home as HomeIcon,
  ArrowRight,
  PhoneCall,
  Video,
  Terminal,
  FolderGit2,
  MessageSquare,
  Play,
  ChevronDown,
  ChevronRight,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import SectionHeading from '../components/SectionHeading';
import CTAButton from '../components/CTAButton';
import nonItHeroImg from '../assets/non-it-hero.jpg';

const targetAudiences = [
  {
    icon: Briefcase,
    title: 'Commerce Graduates',
    desc: 'B.Com, M.Com, and accounting professionals looking to pivot into high-growth database, administration, or backend engineering roles.',
  },
  {
    icon: BookOpen,
    title: 'Arts & Humanities',
    desc: 'B.A., B.Sc, and non-engineering graduates with strong communication skills who want structured, jargon-free IT training from scratch.',
  },
  {
    icon: GraduationCap,
    title: 'Teachers & Educators',
    desc: 'Educators ready to transition their analytical clarity and discipline into systems administration, QA, or software development.',
  },
  {
    icon: Clock,
    title: 'Gap-Year Learners',
    desc: 'Graduates rebuilding momentum after career or exam gaps with hands-on projects and portfolio proof that speak louder than dates.',
  },
  {
    icon: RefreshCw,
    title: 'Career Switchers',
    desc: 'Working professionals from BPO, sales, operations, or support aiming to step into core technical roles through evening & weekend cohorts.',
  },
  {
    icon: HomeIcon,
    title: 'Homemakers Returning to Work',
    desc: '100% online live sessions with recordings and flexible mentor check-ins designed for confident career re-entry from home.',
  },
];

const learningRoadmap = [
  {
    step: '01',
    phase: 'Basics',
    title: 'Computer Fundamentals, Windows & Linux',
    detail:
      'Start from zero: understand how computers, networks, file systems, Windows Administration & Troubleshooting, and Linux commands work in real IT teams.',
  },
  {
    step: '02',
    phase: 'Database',
    title: 'MySQL Database & Data Modeling',
    detail:
      'Learn how businesses store and query data cleanly using tables, joins, constraints, and MySQL performance basics.',
  },
  {
    step: '03',
    phase: 'Programming',
    title: 'Structured Logic with Java or C++',
    detail:
      'Build algorithmic confidence step by step from variables and loops to object-oriented programming in Java - Core to Advanced or C++.',
  },
  {
    step: '04',
    phase: 'Automation',
    title: 'PowerShell Scripting & IT Workflows',
    detail:
      'Automate repetitive system tasks, audits, and administrative reporting using PowerShell scripts.',
  },
  {
    step: '05',
    phase: 'Projects',
    title: 'Real-World Hands-On Projects',
    detail:
      'Apply every skill inside practical lab capstones reviewed line by line by practicing engineers.',
  },
  {
    step: '06',
    phase: 'Interview Prep',
    title: 'Resume Building & Mock Interviews',
    detail:
      'Translate non-IT experience into compelling IT resumes, GitHub portfolios, and realistic technical mock drills.',
  },
  {
    step: '07',
    phase: 'Placement Support',
    title: 'Dedicated Placement Assistance',
    detail:
      'Access interview scheduling, career advisory, and hiring referrals across our verified corporate hiring partner network.',
  },
];

const howYouLearn = [
  {
    icon: Video,
    title: 'Live Mentor-Led Classes',
    desc: 'Interactive evening & weekend sessions where instructors explain every concept patiently and check understanding live.',
  },
  {
    icon: Play,
    title: 'HD Class Recordings',
    desc: 'Missed a session or want to revise a tricky topic? Watch high-definition class recordings anytime on the portal.',
  },
  {
    icon: MessageSquare,
    title: 'Dedicated Doubt Sessions',
    desc: 'Never get stuck alone. Ask beginner questions openly in dedicated doubt-clearing hours with mentors.',
  },
  {
    icon: Terminal,
    title: 'Guided Practice Labs',
    desc: 'Step-by-step hands-on lab exercises across Windows, Linux, MySQL, Java, C++, and PowerShell.',
  },
  {
    icon: FolderGit2,
    title: 'Capstone Project',
    desc: 'Build a real-world portfolio project from scratch that proves job readiness to technical recruiters.',
  },
  {
    icon: UserCheck,
    title: 'Resume + Mock Interviews',
    desc: 'Personalized resume structuring, LinkedIn optimization, and realistic technical + HR mock interview rounds.',
  },
  {
    icon: Sparkles,
    title: 'Free Demo First',
    desc: 'Join a complimentary live demo lesson first to experience our teaching style before making any commitment.',
  },
];

const nonItFaqs = [
  {
    question: 'Do I need any prior coding or computer science degree to start?',
    answer:
      'No prior coding background or CS degree is required. Our roadmap starts right from computer basics, Windows, and Linux fundamentals and progresses step by step at a comfortable pace.',
  },
  {
    question: 'How can I verify if the teaching pace suits me before joining?',
    answer:
      'You can book a Free Demo session first! Attend a live introductory walkthrough, preview the syllabus, and speak with an academic counselor before making any decision.',
  },
  {
    question: 'I am working full-time or returning after a career gap. Are timings flexible?',
    answer:
      'Yes. Live cohorts run online in the evening (6:00 PM IST) and weekends, and every live session recording is uploaded so you can revise at your own pace.',
  },
  {
    question: 'Will my career gap or non-IT background hurt my chances?',
    answer:
      'Employers care most about practical troubleshooting and problem-solving skills. Our capstone projects, GitHub portfolio setup, and mock interviews help you showcase verified capability.',
  },
  {
    question: 'Do you offer placement support for non-IT learners?',
    answer:
      'Yes. We provide dedicated placement support including resume crafting, technical mock interviews, and interview opportunities with our hiring partners.',
  },
];

export default function NonItZeroToHero() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-white overflow-hidden">
      <SeoHead
        title="Non-IT Course — Zero to Hero IT Pathway"
        description="Zero tech background to job-ready IT professional: Windows, Linux, MySQL, Java/C++, PowerShell, live projects & dedicated placement support."
        keywords="Non-IT course, zero coding IT course, career switcher IT training, Windows Linux MySQL Java course, homemakers IT career return, RIS NextGen"
        path="/non-it-zero-to-hero"
      />

      {/* 1. HERO SECTION (Zero prices anywhere on this page) */}
      <section className="relative pt-12 pb-20 md:pt-16 md:pb-24 bg-gradient-to-b from-[#EAF5FF] via-white to-white border-b border-[#E1ECF8]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00A8F0]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-[#5B6B82] mb-6">
            <Link to="/" className="hover:text-[#0B3A8C]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#1565C0]" />
            <span className="text-[#0B3A8C] font-bold">Non-IT Course</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#00A8F0]/35 text-[#0B3A8C] text-xs font-semibold tracking-wider uppercase mb-5 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#00A8F0] animate-pulse" />
                <span>Non-IT Course • Zero to Hero Pathway</span>
              </div>

              <h1 className="font-['Plus_Jakarta_Sans'] font-extrabold text-4xl sm:text-5xl lg:text-[3.25rem] text-[#0A1A33] leading-[1.1] tracking-tight mb-5">
                From zero tech background to{' '}
                <span className="bg-gradient-to-r from-[#0B3A8C] via-[#1565C0] to-[#00A8F0] bg-clip-text text-transparent">
                  job-ready IT professional.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#5B6B82] leading-relaxed max-w-2xl mb-8">
                No computer science degree? No coding experience? No problem. Start with foundational computer, Windows, and Linux skills, build up through databases, programming, and automation, ship real projects, and prepare for IT interviews with patient mentor support.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <CTAButton
                  to="/courses#free-demo"
                  variant="gradient"
                  size="lg"
                  icon={Play}
                  iconPosition="left"
                >
                  Book a Free Demo
                </CTAButton>
                <CTAButton
                  to="/contact"
                  variant="outline"
                  size="lg"
                  icon={PhoneCall}
                  iconPosition="left"
                >
                  Talk to a Counselor
                </CTAButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#D8E8F8] bg-[#0A1A33] aspect-[4/3]">
                <img
                  src={nonItHeroImg}
                  alt="Non-IT career switcher learning Linux, databases, and software workflows with live online mentorship at RIS NextGen"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A33]/65 via-transparent to-[#0A1A33]/20 pointer-events-none" />

                <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2 z-10">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A1A33]/80 backdrop-blur-md border border-white/20 text-[11px] font-bold uppercase tracking-widest text-[#7DD3FC]">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    No Coding Background Needed
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO IT'S FOR */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="BUILT FOR BEGINNERS"
            title="Who This Pathway Is"
            gradientWord="Designed For"
            subtitle="Whether you are starting fresh, switching industries, or restarting your career, our step-by-step teaching assumes zero prior tech background."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {targetAudiences.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-[#F8FBFE] border border-[#D8E8F8] hover:border-[#1565C0] hover:bg-white hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#EAF5FF] text-[#0B3A8C] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-[#0A1A33] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5B6B82] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. STEP-BY-STEP LEARNING ROADMAP */}
      <section className="py-16 md:py-24 bg-[#F8FBFE] border-y border-[#E1ECF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="STRUCTURED CURRICULUM PATH"
            title="Your Step-by-Step"
            gradientWord="Non-IT Course Roadmap"
            subtitle="Follow a clear, logical progression from fundamental computing to real projects and interview readiness."
          />

          <div className="max-w-4xl mx-auto space-y-4">
            {learningRoadmap.map((stage, idx) => (
              <div
                key={stage.step}
                className="relative bg-white rounded-2xl p-5 sm:p-6 border border-[#D8E8F8] shadow-xs flex flex-col sm:flex-row items-start gap-4 sm:gap-6 hover:border-[#1565C0] transition-colors"
              >
                <div className="flex items-center gap-3 shrink-0">
                  <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0B3A8C] to-[#1565C0] text-white font-['Plus_Jakarta_Sans'] font-extrabold text-xl flex items-center justify-center shadow-sm">
                    {stage.step}
                  </span>
                  <span className="sm:hidden px-3 py-1 rounded-full text-xs font-bold bg-[#EAF5FF] text-[#0B3A8C]">
                    {stage.phase}
                  </span>
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="hidden sm:inline-block px-3 py-0.5 rounded-full text-xs font-bold bg-[#EAF5FF] text-[#0B3A8C]">
                      {stage.phase}
                    </span>
                    <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-[#0A1A33]">
                      {stage.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#5B6B82] leading-relaxed">
                    {stage.detail}
                  </p>
                </div>

                {idx < learningRoadmap.length - 1 && (
                  <div aria-hidden="true" className="hidden sm:flex items-center text-xs font-bold text-[#1565C0] self-center">
                    Next &rarr;
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW YOU LEARN ON RIS NEXTGEN */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="How You Learn on"
            gradientWord="RIS NextGen"
            subtitle="Designed so complete beginners never feel lost - learn live, revise anytime, practice in labs, and verify with a free demo first."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howYouLearn.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-[#F8FBFE] border border-[#D8E8F8] hover:bg-white hover:shadow-md transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0B3A8C] text-white flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#0A1A33] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5B6B82] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}

            {/* CTA Card as 8th grid item */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#0B3A8C] to-[#1565C0] text-white flex flex-col justify-between">
              <div>
                <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl mb-2">
                  Ready to Experience a Class?
                </h3>
                <p className="text-xs sm:text-sm text-blue-100 leading-relaxed mb-5">
                  Start with a zero-obligation Free Demo or talk to an academic counselor about your background.
                </p>
              </div>
              <CTAButton
                to="/courses#free-demo"
                variant="white"
                size="sm"
                fullWidth
                icon={ArrowRight}
              >
                Book a Free Demo
              </CTAButton>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ FOR NON-IT LEARNERS */}
      <section className="py-16 md:py-20 bg-[#F8FBFE] border-t border-[#E1ECF8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="BEGINNER FAQS"
            title="Common Questions from"
            gradientWord="Non-IT Learners"
            subtitle="Everything you want to know before taking your first step into IT."
          />

          <div className="space-y-3 mb-10">
            {nonItFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border overflow-hidden transition-all ${isOpen ? 'bg-[#EAF5FF]/40 border-[#1565C0]/50' : 'bg-white border-[#D8E8F8]'
                    }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-['Plus_Jakarta_Sans'] font-bold text-lg sm:text-xl text-[#0A1A33]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0B3A8C] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#5B6B82] leading-relaxed border-t border-[#D8E8F8]/60 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <CTAButton
              to="/courses#free-demo"
              variant="gradient"
              size="lg"
              icon={Play}
              iconPosition="left"
            >
              Book a Free Demo
            </CTAButton>
            <CTAButton
              to="/contact"
              variant="outline"
              size="lg"
              icon={PhoneCall}
              iconPosition="left"
            >
              Talk to a Counselor
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
