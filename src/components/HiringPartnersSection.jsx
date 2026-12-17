import React from 'react';
import { ShieldCheck, Building2 } from 'lucide-react';
import { hiringPartners } from '../data/courses';
import SectionHeading from './SectionHeading';

export default function HiringPartnersSection({ id = 'partners' }) {
  return (
    <section id={id} className="py-20 md:py-28 bg-white border-t border-[#E1ECF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SectionHeading
          badge="HIRING COLLABORATIONS"
          title="Verified Industry"
          gradientWord="Hiring Partners"
          subtitle="Our learners build scalable production software and prepare for roles across our verified corporate hiring partner network."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
          {hiringPartners.map((partner) => {
            if (partner.isSummaryCard) {
              return (
                <div
                  key={partner.id}
                  className="rounded-3xl border-2 border-[#0B3A8C] bg-gradient-to-br from-[#0B3A8C] via-[#1565C0] to-[#0077B6] text-white p-8 flex flex-col items-center justify-center text-center shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  <div className="font-['Plus_Jakarta_Sans'] font-extrabold text-5xl sm:text-6xl text-cyan-200 leading-none mb-2">
                    {partner.prominentNumber || '10+'}
                  </div>
                  <h3 className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl text-white tracking-tight">
                    {partner.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-100 mt-2 font-medium">
                    {partner.industry}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-xs font-bold">
                    <Building2 className="w-3.5 h-3.5 text-cyan-200" />
                    {partner.tier}
                  </span>
                </div>
              );
            }

            return (
              <div
                key={partner.id}
                className="rounded-3xl border-2 border-[#D8E8F8] bg-[#F8FBFE] hover:bg-white hover:border-[#1565C0] hover:shadow-xl p-8 flex flex-col items-center justify-center text-center transition-all duration-300 group"
              >
                {/* Clean Logo Monogram Card (text fallback if logo image unavailable) */}
                {partner.logoUrl ? (
                  <img
                    src={partner.logoUrl}
                    alt={`${partner.name} logo`}
                    className="h-14 w-auto object-contain mb-4"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${partner.accentBg || 'from-[#0B3A8C] to-[#1565C0]'} text-white font-['Plus_Jakarta_Sans'] font-extrabold text-xl flex items-center justify-center mb-4 shadow-md group-hover:scale-105 transition-transform`}
                  >
                    {partner.shortCode}
                  </div>
                )}

                <h3 className="font-['Plus_Jakarta_Sans'] font-extrabold text-xl sm:text-2xl text-[#0A1A33] group-hover:text-[#0B3A8C] transition-colors tracking-tight leading-snug">
                  {partner.name}
                </h3>
                <p className="text-xs text-[#5B6B82] mt-2 font-medium">
                  {partner.industry}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {partner.tier}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-xs text-[#5B6B82] flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#1565C0]" />
          <span>Verified corporate collaborations &amp; dedicated placement support.</span>
        </div>
      </div>
    </section>
  );
}
