import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/media';
import {
  COMPANY_INFO,
  PageSlug,
  PROJECT_EXPERIENCE,
  SOCIAL_HOUSING_FAQS,
  VERIFIED_TESTIMONIALS,
} from '../data/siteData';
import { EicrProgrammeOrganiser, ProgrammeScopeDraft } from '../components/EicrProgrammeOrganiser';
import { FaqAccordion } from '../components/FaqAccordion';
import { SiteImage } from '../components/SiteImage';
import { EpixWorkflowDiagram, VentilationAirflowDiagram } from '../components/TechnicalVisuals';

interface SocialHousingPageProps {
  onNavigate: (path: PageSlug, anchor?: string, preselectService?: string) => void;
  onStartProgrammeEnquiry: (draft: ProgrammeScopeDraft) => void;
}

export const SocialHousingPage: React.FC<SocialHousingPageProps> = ({
  onNavigate,
  onStartProgrammeEnquiry,
}) => {
  return (
    <div className="animate-panel-enter">
      {/* 1. Distinct Social Housing Hero */}
      <section className="bg-[#0B1626] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="font-mono text-xs text-[#F5C542] mb-4">
                  Social Housing Associations · Local Authorities · Asset Management
                </p>
                <h1 className="font-display text-[34px] sm:text-[46px] lg:text-[56px] font-bold tracking-tight leading-[1.08] text-white">
                  Electrical services for safer social housing.
                </h1>
                <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-[60ch]">
                  Manchester Electrical supports registered social housing providers with portfolio-wide EICR programmes, remedial works, electric radiator upgrades, ventilation systems and specialist DNO-authorised isolator installations.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact/', undefined, 'Social housing programme')}
                    className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3.5 rounded-[9px] bg-[#F5C542] hover:bg-[#E5B32E] text-[#0B1626] font-semibold text-sm transition-colors group"
                  >
                    <span>Discuss a Housing Programme</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                  <a
                    href="#programme-organiser"
                    className="inline-flex items-center justify-center min-h-[52px] px-6 py-3.5 rounded-[9px] bg-[#132438] hover:bg-[#1B334F] border border-white/20 text-white font-semibold text-sm transition-colors"
                  >
                    Outline EICR Scope
                  </a>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-300">
                <span>Trusted by housing providers including MSV and Irwell Valley Homes (IVH)</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>Epix Evidence &amp; Certification</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SiteImage
                asset={MEDIA_ASSETS.heroSocialHousing}
                priority
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px]"
                className="rounded-[18px] border border-white/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Housing-Provider Challenges & Value of Coordinated Delivery */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#475569] mb-3">SECTOR ACCOUNTABILITY</p>
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0B1626] leading-[1.15]">
                Built around the operational realities of housing safety teams.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-4 text-base sm:text-lg text-[#475569] leading-relaxed">
              <p>
                Managing electrical safety across thousands of tenanted homes demands disciplined access coordination, consistent BS 7671 coding and clear visibility of completed certificates.
              </p>
              <p>
                When contractors delay paperwork or fail to document isolation seals properly, asset management teams are left chasing compliance evidence before audits. Manchester Electrical bridges site execution and audit governance with structured Epix reporting and direct leadership involvement.
              </p>
            </div>
          </div>

          {/* 3. Core Social Housing Capabilities */}
          <div className="mt-14 pt-12 border-t border-[#DCE2E8]">
            <h3 className="font-display text-2xl font-bold text-[#0B1626] mb-8">
              Core Social Housing Electrical Capabilities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  num: '01',
                  title: 'EICR Inspection Programmes',
                  desc: 'Systematic five-year periodic electrical testing cycles across occupied and void properties, certified on NAPIT documentation.',
                },
                {
                  num: '02',
                  title: 'C1, C2 & FI Remedial Works',
                  desc: 'Prompt resolution of unsatisfactory observations to support statutory 28-day remediation timeframes.',
                },
                {
                  num: '03',
                  title: 'Consumer Unit & RCBO Upgrades',
                  desc: 'Modern metal-clad distribution upgrades with RCD/RCBO protection and Type 2 surge protection where specified.',
                },
                {
                  num: '04',
                  title: '100A Double-Pole Isolators',
                  desc: 'DNO-authorised cut-out removal and Wylex Rec2 / Rec2SPD / Rec4 isolator installations with traceable security seals.',
                },
                {
                  num: '05',
                  title: 'Electric Radiator Upgrades',
                  desc: 'Planned replacement of legacy storage and electric heating circuits across managed residential portfolios.',
                },
                {
                  num: '06',
                  title: 'Ventilation & PIV Systems',
                  desc: 'Extractor fan upgrades and loft-mounted Positive Input Ventilation installations supporting damp and condensation control.',
                },
                {
                  num: '07',
                  title: 'Communal & Emergency Lighting',
                  desc: 'Installation, periodic inspection and maintenance of communal stairway lighting and emergency escape circuits.',
                },
                {
                  num: '08',
                  title: 'Reactive & Planned Maintenance',
                  desc: 'Responsive electrical fault finding, circuit repairs and ongoing maintenance for housing stock.',
                },
              ].map((cap) => (
                <div
                  key={cap.num}
                  className="bg-[#F6F7F9] border border-[#DCE2E8] rounded-2xl p-6"
                >
                  <span className="font-mono text-xs text-[#475569] tabular-nums">{cap.num}.</span>
                  <h4 className="font-display text-lg font-bold text-[#0B1626] mt-2">{cap.title}</h4>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">{cap.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Prominent Audit & Testimonial Proof Band */}
      <section className="bg-[#0B1626] text-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-4 space-y-3">
              <p className="font-mono text-xs text-[#F5C542]">ATTRIBUTED CLIENT AUDIT FEEDBACK</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                Top-scoring contractor in external client audits for three consecutive months.
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Reported by Electrical Safety Manager Chris Topham following external compliance audits of contractor standards.
              </p>
            </div>

            <blockquote className="lg:col-span-8 bg-[#132438] border border-white/15 rounded-2xl p-7 sm:p-9">
              <p className="text-lg sm:text-xl text-white leading-relaxed font-medium">
                &ldquo;{VERIFIED_TESTIMONIALS[0].quote}&rdquo;
              </p>
              <footer className="mt-6 pt-4 border-t border-white/10 text-sm">
                <span className="font-display font-bold text-white">
                  {VERIFIED_TESTIMONIALS[0].author}
                </span>
                <span className="text-slate-300">
                  {' '}
                  — {VERIFIED_TESTIMONIALS[0].role}
                  {VERIFIED_TESTIMONIALS[0].organisation
                    ? `, ${VERIFIED_TESTIMONIALS[0].organisation}`
                    : ''}
                </span>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* 5. Epix Reporting & Resident-Focused Delivery */}
      <section className="bg-[#F6F7F9] py-16 sm:py-20 lg:py-24 border-b border-[#DCE2E8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <EpixWorkflowDiagram />
            </div>
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-xs text-[#475569]">RESIDENT &amp; AUDIT GOVERNANCE</p>
              <h2 className="font-display text-[28px] sm:text-[34px] font-bold tracking-tight text-[#0B1626] leading-[1.15]">
                Resident-aware site delivery backed by verifiable digital records.
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                Working inside occupied homes requires clear communication, punctual attendance and tidy work areas. Every visit follows documented risk assessments, staged photographs and traceable engineer seal logging where cut-outs are removed.
              </p>
              <blockquote className="bg-white border border-[#DCE2E8] rounded-xl p-5 text-sm text-[#475569] leading-relaxed">
                &ldquo;{VERIFIED_TESTIMONIALS[1].quote}&rdquo;
                <footer className="mt-3 font-semibold text-[#0B1626]">
                  {VERIFIED_TESTIMONIALS[1].author} · {VERIFIED_TESTIMONIALS[1].role}
                  {VERIFIED_TESTIMONIALS[1].organisation
                    ? `, ${VERIFIED_TESTIMONIALS[1].organisation}`
                    : ''}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Dedicated Ventilation Section (#ventilation) */}
      <section id="ventilation" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono text-xs text-[#475569]">VENTILATION SPECIALISTS</p>
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0B1626] leading-[1.15]">
                Extractor fans and Positive Input Ventilation (PIV) for healthier homes.
              </h2>
              <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
                Effective mechanical ventilation helps housing associations control excess indoor humidity, reduce surface condensation and protect properties against damp and mould growth.
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#101827] pt-1">
                <li>• Kitchen and bathroom humidity-sensing and continuous extractor upgrades</li>
                <li>• Loft-mounted Positive Input Ventilation (PIV) units with filtered air supply</li>
                <li>• Dedicated fused spur isolation, neat containment and electrical commissioning</li>
              </ul>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact/', undefined, 'Ventilation project')}
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[8px] bg-[#0B1626] hover:bg-[#132438] text-white text-sm font-semibold transition-colors"
                >
                  <span>Discuss a Ventilation Programme</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <VentilationAirflowDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Verified Programme Experience + Isolator Feature Photo */}
      <section className="bg-[#F6F7F9] py-16 sm:py-20 lg:py-24 border-y border-[#DCE2E8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <SiteImage
                asset={MEDIA_ASSETS.featureIsolator}
                aspectClass="aspect-[4/3]"
                className="rounded-2xl border border-[#DCE2E8]"
                showCaption
              />
              <blockquote className="mt-6 bg-white border border-[#DCE2E8] rounded-2xl p-6">
                <p className="text-sm text-[#475569] leading-relaxed">
                  &ldquo;{VERIFIED_TESTIMONIALS[2].quote}&rdquo;
                </p>
                <footer className="mt-4 text-xs font-semibold text-[#0B1626]">
                  {VERIFIED_TESTIMONIALS[2].author} · {VERIFIED_TESTIMONIALS[2].role}
                  {VERIFIED_TESTIMONIALS[2].organisation
                    ? ` (${VERIFIED_TESTIMONIALS[2].organisation})`
                    : ''}
                </footer>
              </blockquote>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono text-xs text-[#475569]">PROGRAMME TRACK RECORD</p>
              <h2 className="font-display text-[28px] sm:text-[34px] font-bold tracking-tight text-[#0B1626] leading-[1.15]">
                Verified delivery across testing, heating upgrades and isolators.
              </h2>
              <div className="space-y-4">
                {PROJECT_EXPERIENCE.map((item) => (
                  <div key={item.id} className="bg-white border border-[#DCE2E8] rounded-xl p-5 sm:p-6">
                    <p className="text-xs font-medium text-[#475569]">
                      {item.category} · {item.clientType}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#0B1626] mt-1">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">{item.scopeSummary}</p>
                    <p className="mt-2 text-xs text-[#101827] font-medium">{item.outcomeReference}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Interactive EICR Programme Scope Organiser */}
      <section id="programme-organiser" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <EicrProgrammeOrganiser onProceedToEnquiry={onStartProgrammeEnquiry} />
        </div>
      </section>

      {/* 9. Social Housing Procurement FAQs */}
      <section className="bg-[#F6F7F9] py-16 sm:py-20 lg:py-24 border-t border-[#DCE2E8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <FaqAccordion
            items={SOCIAL_HOUSING_FAQS}
            heading="Social housing procurement questions"
            intro="Key operational details for asset managers, electrical safety managers and procurement leads."
          />
        </div>
      </section>

      {/* 10. Prominent Tender & Partnership CTA */}
      <section className="bg-white py-16 sm:py-20 border-t border-[#DCE2E8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="bg-[#0B1626] text-white rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight leading-[1.12]">
                A dependable electrical partner for your housing portfolio.
              </h2>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">
                Contact Manchester Electrical to discuss planned EICR programmes, tender opportunities, ventilation works or 100A isolator rollouts.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/contact/', undefined, 'Social housing programme')}
                className="inline-flex items-center gap-2 min-h-[52px] px-7 py-3.5 rounded-[9px] bg-[#F5C542] hover:bg-[#E5B32E] text-[#0B1626] font-semibold text-sm transition-colors"
              >
                <span>Submit a Tender Enquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={COMPANY_INFO.telephoneHref}
                className="inline-flex items-center gap-2 min-h-[52px] px-6 py-3.5 rounded-[9px] bg-[#132438] hover:bg-[#1C334F] border border-white/20 text-white font-semibold text-sm transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{COMPANY_INFO.telephoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
