import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import MissionRisSection from '../components/MissionRisSection';
import CTAButton from '../components/CTAButton';

export default function MissionRis() {
  return (
    <div className="bg-white">
      <SeoHead
        title="Mission RIS - Empowering Job-Ready Tech Talent"
        description="Discover Mission RIS at RIS NextGen: Learn, Practice, Build, and Get Hired with mentor-led practical training and dedicated placement support."
        path="/mission-ris"
      />

      {/* Breadcrumb & Intro Header */}
      <section className="pt-10 pb-12 bg-gradient-to-b from-[#EAF5FF]/90 to-white border-b border-[#D8E8F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-[#5B6B82] mb-4">
            <Link to="/" className="hover:text-[#0B3A8C]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#1565C0]" />
            <Link to="/about" className="hover:text-[#0B3A8C]">About</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#1565C0]" />
            <span className="text-[#0B3A8C] font-bold">Mission RIS</span>
          </nav>

          <div className="max-w-3xl">
            <h1 className="font-['Plus_Jakarta_Sans'] font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#0A1A33] leading-tight mb-4">
              Mission RIS:{' '}
              <span className="bg-gradient-to-r from-[#0B3A8C] via-[#1565C0] to-[#00A8F0] bg-clip-text text-transparent">
                Skilled Talent Accessible to Everyone
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#5B6B82] leading-relaxed mb-6">
              Our commitment is simple: give every motivated learner - whether a college student, working professional, or non-IT career switcher  direct access to practitioner mentorship, real labs, and career readiness.
            </p>
            <div className="flex flex-wrap gap-3">
              <CTAButton to="/courses" variant="gradient" size="md" icon={ArrowRight}>
                Explore All Courses
              </CTAButton>
              <CTAButton to="/non-it-zero-to-hero" variant="outline" size="md">
                Non-IT Course
              </CTAButton>
            </div>
          </div>
        </div>
      </section>

      <MissionRisSection showPageLink={false} />
    </div>
  );
}
