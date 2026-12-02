import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Phone } from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/media';
import {
  ACCREDITATIONS,
  COMPANY_INFO,
  CORE_SERVICES,
  HOMEPAGE_FAQS,
  ISOLATOR_MODELS,
  PageSlug,
  PROJECT_EXPERIENCE,
  VERIFIED_TESTIMONIALS,
} from '../data/siteData';
import { FaqAccordion } from '../components/FaqAccordion';
import { SiteImage } from '../components/SiteImage';
import {
  EpixWorkflowDiagram,
  GreaterManchesterCoverageDiagram,
} from '../components/TechnicalVisuals';

interface HomePageProps {
  onNavigate: (path: PageSlug, anchor?: string, preselectService?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [expandedService, setExpandedService] = useState<string | null>('social-housing');

  return (
    <div className="animate-panel-enter">
      {/* Section 1 — Signature Architectural Hero */}
      <section className="bg-[#0B1626] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="font-mono text-xs tracking-wide text-[#F5C542] mb-4">
                  Greater Manchester · Commercial, Social Housing &amp; Testing
                </p>
                <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[64px] font-bold tracking-tight leading-[1.06] text-white max-w-xl">
                  Electrical expertise. Built on trust.
                </h1>
                <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-[60ch]">
                  Manchester Electrical delivers NAPIT-certified testing programmes, social housing electrical contracts, commercial installations, domestic works and specialist 100A double-pole isolator services across Greater Manchester.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact/')}
                    className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3.5 rounded-[9px] bg-[#F5C542] hover:bg-[#E5B32E] text-[#0B1626] font-semibold text-[15px] transition-colors group"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById('core-services');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center justify-center min-h-[52px] px-6 py-3.5 rounded-[9px] bg-[#132438] hover:bg-[#1A314C] border border-white/20 text-white font-semibold text-[15px] transition-colors"
                  >
                    Explore Our Expertise
                  </button>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-300">
                <span>NAPIT Approved Contractor</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>TrustMark Registered</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>DNO Cut-Out Authorised</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>Established 2014</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SiteImage
                asset={MEDIA_ASSETS.heroCommercial}
                priority
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px]"
                className="rounded-[18px] border border-white/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — Accreditation & Credibility Strip */}
      <section className="bg-[#F6F7F9] border-b border-[#DCE2E8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {ACCREDITATIONS.map((item) => (
              <div key={item.code} className="space-y-1.5">
                <p className="font-mono text-xs font-medium text-[#0B1626] tracking-wide">
                  {item.code}
                </p>
                <h2 className="font-display text-base font-bold text-[#0B1626]">{item.name}</h2>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Editorial Company Introduction */}
      <section className="bg-white py-16 sm:py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#475569] mb-3">ABOUT MANCHESTER ELECTRICAL</p>
              <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[42px] font-bold tracking-tight text-[#0B1626] leading-[1.12]">
                Dependable electrical contracting for housing providers, estates and homes.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-[65ch]">
              <p>
                Established in {COMPANY_INFO.tradingSince} and operating from Abbey Hey in Manchester, {COMPANY_INFO.registeredName} delivers electrical installation, inspection, compliance and planned maintenance contracts throughout Greater Manchester and surrounding North West areas.
              </p>
              <p>
                We are structured for organisations that cannot afford compliance gaps or unreliable communication—combining qualified electrical engineers, site-specific safety risk assessments and transparent job tracking through Epix.
              </p>
              <div className="pt-3 flex flex-wrap gap-6 text-sm font-semibold text-[#0B1626]">
                <button
                  type="button"
                  onClick={() => onNavigate('/about/')}
                  className="inline-flex items-center gap-2 hover:text-[#132438] underline underline-offset-4"
                >
                  <span>Read our company profile &amp; verified project experience</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 — Core Service Solutions (Asymmetric Bento + Expandable Specs) */}
      <section id="core-services" className="bg-[#F6F7F9] py-16 sm:py-20 lg:py-28 border-y border-[#DCE2E8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-[#475569] mb-3">CORE CAPABILITIES</p>
            <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[44px] font-bold tracking-tight text-[#0B1626] leading-[1.12]">
              Structured electrical services built around compliance and reliability.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {CORE_SERVICES.map((service) => {
              const isExpanded = expandedService === service.id;
              const spanClass = service.featured ? 'lg:col-span-6' : 'lg:col-span-6';
              return (
                <article
                  key={service.id}
                  className={`${spanClass} bg-white border border-[#DCE2E8] rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#0B1626]/35`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="font-mono text-xs font-medium text-[#475569] tabular-nums">
                        {service.number}. Service Area
                      </span>
                      <button
                        type="button"
                        onClick={() => setExpandedService(isExpanded ? null : service.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1626] hover:text-[#132438] py-1 px-2 rounded focus-visible:outline-2"
                      >
                        <span>{isExpanded ? 'Hide scope' : 'View scope'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <h3 className="font-display text-[22px] sm:text-[26px] font-bold text-[#0B1626] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[15px] sm:text-base text-[#475569] leading-relaxed">
                      {service.summary}
                    </p>

                    {isExpanded && (
                      <ul className="mt-5 pt-5 border-t border-[#DCE2E8] space-y-2 text-sm text-[#101827]">
                        {service.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2.5">
                            <span className="text-[#0B1626] font-mono text-xs mt-1" aria-hidden="true">
                              —
                            </span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#DCE2E8] flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate(service.targetPath, service.anchor, service.title)}
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[8px] bg-[#0B1626] hover:bg-[#132438] text-white text-sm font-semibold transition-colors group"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5 — Social Housing Expertise Spotlight */}
      <section className="bg-[#0B1626] text-white py-16 sm:py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <SiteImage
                asset={MEDIA_ASSETS.heroSocialHousing}
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px]"
                className="rounded-[18px] border border-white/10"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="font-mono text-xs text-[#F5C542] mb-3">SOCIAL HOUSING SPECIALISTS</p>
              <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[44px] font-bold tracking-tight leading-[1.12] text-white">
                Built for housing associations, asset managers and safety teams.
              </h2>
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
                Social housing compliance requires more than technical competence on the tools. Housing providers need predictable resident access coordination, consistent BS 7671 reporting, prompt C1/C2/FI remedial completion and clear audit trails.
              </p>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Trusted by housing providers including MSV and Irwell Valley Homes (IVH), we deliver EICR cycles, responsive repairs, electric radiator upgrades, ventilation programmes and specialist 100A double-pole isolator rollouts.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/social-housing-associations/')}
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-[9px] bg-[#F5C542] hover:bg-[#E5B32E] text-[#0B1626] font-semibold text-sm transition-colors group"
                >
                  <span>Explore Our Social Housing Services</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 — Digital Project Visibility & Epix */}
      <section className="bg-white py-16 sm:py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-xs text-[#475569]">OPERATIONAL TRANSPARENCY</p>
              <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[42px] font-bold tracking-tight text-[#0B1626] leading-[1.12]">
                Job tracking, photographic evidence and certificates through Epix.
              </h2>
              <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
                Manchester Electrical uses the Epix job-management workflow so housing safety managers and commercial clients have clear operational visibility without chasing paperwork.
              </p>
              <ul className="space-y-3 text-[15px] text-[#101827] pt-2">
                <li className="pb-3 border-b border-[#DCE2E8]">
                  <strong className="text-[#0B1626]">Project progress visibility:</strong> Follow scheduled properties and job status from allocation to completion.
                </li>
                <li className="pb-3 border-b border-[#DCE2E8]">
                  <strong className="text-[#0B1626]">Photographic job evidence:</strong> Staged site photographs and engineer-traceable seal records stored against each job.
                </li>
                <li>
                  <strong className="text-[#0B1626]">Downloadable certification:</strong> Retrieve NAPIT electrical certificates and inspection reports whenever required.
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <EpixWorkflowDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 — Why Manchester Electrical (Numbered Editorial List) */}
      <section className="bg-[#F6F7F9] py-16 sm:py-20 lg:py-24 border-y border-[#DCE2E8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#475569] mb-3">OPERATIONAL STANDARDS</p>
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0B1626] leading-[1.15]">
                Why clients trust Manchester Electrical.
              </h2>
              <p className="mt-4 text-base text-[#475569] leading-relaxed">
                Our reputation is built on straightforward engineering standards, qualified staff and transparent communication.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#DCE2E8] border-t border-b border-[#DCE2E8]">
              {[
                {
                  num: '01',
                  title: 'Qualified, Approved Engineers',
                  desc: 'NAPIT-approved electrical contractors trained to BS 7671 18th Edition standards across domestic, commercial and social housing installations.',
                },
                {
                  num: '02',
                  title: 'Safety-Led Working Practices',
                  desc: 'Safety is our primary operational policy, supported by site-specific risk assessments for residents, clients, engineers and the general public.',
                },
                {
                  num: '03',
                  title: 'Traceable Audit Accountability',
                  desc: 'Photographic stage documentation, Epix digital records and uniquely numbered DNO sealing pliers provide verifiable accountability on every visit.',
                },
                {
                  num: '04',
                  title: 'Clear & Competitive Quotations',
                  desc: 'Free, no-obligation site assessments and transparent project proposals scoped accurately to client budgets without hidden surprises.',
                },
                {
                  num: '05',
                  title: 'Responsive Communication & Minimal Disruption',
                  desc: 'Direct coordination with planned surveyors, safety managers, facilities teams and residents to keep projects moving on schedule.',
                },
              ].map((row) => (
                <div key={row.num} className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#475569] tabular-nums">{row.num}.</span>
                    <h3 className="font-display text-lg font-bold text-[#0B1626]">{row.title}</h3>
                  </div>
                  <p className="sm:col-span-7 text-[15px] text-[#475569] leading-relaxed">{row.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 8 — Selected Work & Verified Project Experience */}
      <section className="bg-white py-16 sm:py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#475569] mb-3">VERIFIED EXPERIENCE</p>
              <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[42px] font-bold tracking-tight text-[#0B1626] leading-[1.12]">
                Selected work across Greater Manchester housing and commercial programmes.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/about/', 'project-experience')}
              className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[8px] border border-[#DCE2E8] hover:border-[#0B1626] text-sm font-semibold text-[#0B1626] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>View Our Project Experience</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECT_EXPERIENCE.map((item) => (
              <article
                key={item.id}
                className="bg-[#F6F7F9] border border-[#DCE2E8] rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#475569] font-medium mb-3">
                    {item.category} <span aria-hidden="true">·</span> {item.clientType}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1626] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] text-[#475569] leading-relaxed">{item.scopeSummary}</p>
                </div>
                <div className="mt-6 pt-5 border-t border-[#DCE2E8] space-y-2 text-sm">
                  <p className="text-[#101827]">
                    <span className="font-semibold text-[#0B1626]">Delivery:</span> {item.deliveryApproach}
                  </p>
                  <p className="text-[#475569]">
                    <span className="font-semibold text-[#0B1626]">Verified record:</span> {item.outcomeReference}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9 — Specialist 100A Double-Pole Isolator Capabilities */}
      <section className="bg-[#F6F7F9] py-16 sm:py-20 lg:py-28 border-y border-[#DCE2E8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono text-xs text-[#475569] mb-3">SPECIALIST AUTHORISATION</p>
                <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0B1626] leading-[1.15]">
                  DNO-authorised 100A double-pole isolator installations.
                </h2>
                <p className="mt-4 text-base text-[#475569] leading-relaxed">
                  With more than 12,000 installations completed over five years, Manchester Electrical is SIP-registered and DNO-authorised for main cut-out removal by individually authorised operatives using individually identifiable sealing equipment—available nationwide for specialist isolator programmes.
                </p>
              </div>
              <SiteImage
                asset={MEDIA_ASSETS.featureIsolator}
                aspectClass="aspect-[4/3]"
                className="rounded-2xl border border-[#DCE2E8]"
                showCaption
              />
            </div>

            <div className="lg:col-span-7 bg-white border border-[#DCE2E8] rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-[#0B1626] mb-2">
                Installed Isolator Hardware Specifications
              </h3>
              <p className="text-sm text-[#475569] mb-6">
                Matched to residential, communal three-phase and extended sub-mains property requirements.
              </p>

              <div className="divide-y divide-[#DCE2E8]">
                {ISOLATOR_MODELS.map((spec) => (
                  <div key={spec.model} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-base font-bold text-[#0B1626]">{spec.model}</h4>
                      <span className="font-mono text-xs text-[#475569]">{spec.poles}</span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">{spec.application}</p>
                    <p className="mt-1 text-xs text-[#101827]">{spec.feature}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-[#DCE2E8]">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/periodic-inspecting-and-testing/', 'double-pole-isolators')
                  }
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[8px] bg-[#0B1626] hover:bg-[#132438] text-white text-sm font-semibold transition-colors"
                >
                  <span>Read Technical Isolator Guidance</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10 — How We Work (4-Stage Journey) */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-[#475569] mb-3">DELIVERY WORKFLOW</p>
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0B1626]">
              From initial discussion to certified handover.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Discuss the requirements',
                text: 'Review property types, compliance priorities, access considerations and target timescales with our team.',
              },
              {
                step: '02',
                title: 'Scope review & proposal',
                text: 'Conduct site assessments where needed and prepare a clear, itemised quotation aligned with your specification.',
              },
              {
                step: '03',
                title: 'Coordinate & deliver',
                text: 'Schedule qualified engineers with risk assessments, resident liaison and staged photographic records.',
              },
              {
                step: '04',
                title: 'Reporting & handover',
                text: 'Issue NAPIT certification, EICR documentation and accessible job evidence for straightforward compliance review.',
              },
            ].map((stage) => (
              <div
                key={stage.step}
                className="border border-[#DCE2E8] rounded-2xl p-6 bg-[#F6F7F9] flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-sm font-medium text-[#0B1626] tabular-nums">
                    Stage {stage.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0B1626] mt-3">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">{stage.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 11 — Verified Customer Testimonials */}
      <section className="bg-[#0B1626] text-white py-16 sm:py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-[#F5C542] mb-3">CLIENT FEEDBACK</p>
            <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[44px] font-bold tracking-tight leading-[1.12]">
              Proven with housing safety and asset management leaders.
            </h2>
          </div>

          {/* Primary Featured Testimonial */}
          <blockquote className="bg-[#132438] border border-white/15 rounded-2xl p-7 sm:p-10 lg:p-12 mb-8">
            <p className="font-mono text-xs text-[#F5C542] mb-4">
              {VERIFIED_TESTIMONIALS[0].highlight}
            </p>
            <p className="font-display text-xl sm:text-2xl lg:text-[28px] font-medium text-white leading-[1.35] max-w-4xl">
              &ldquo;{VERIFIED_TESTIMONIALS[0].quote}&rdquo;
            </p>
            <footer className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-display font-bold text-white text-base">
                  {VERIFIED_TESTIMONIALS[0].author}
                </p>
                <p className="text-sm text-slate-300">
                  {VERIFIED_TESTIMONIALS[0].role}
                  {VERIFIED_TESTIMONIALS[0].organisation
                    ? ` · ${VERIFIED_TESTIMONIALS[0].organisation}`
                    : ''}
                </p>
              </div>
              <p className="text-xs text-slate-400">{VERIFIED_TESTIMONIALS[0].context}</p>
            </footer>
          </blockquote>

          {/* Secondary Verified Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VERIFIED_TESTIMONIALS.slice(1).map((t) => (
              <blockquote
                key={t.id}
                className="bg-[#132438]/70 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <p className="text-base text-slate-200 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-6 pt-4 border-t border-white/10">
                  <p className="font-display font-bold text-white text-sm">{t.author}</p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {t.role}
                    {t.organisation ? ` · ${t.organisation}` : ''}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Section 12 — Service Coverage */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-xs text-[#475569]">SERVICE COVERAGE</p>
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0B1626] leading-[1.15]">
                Rooted in Manchester. Serving Greater Manchester and the North West.
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                From our offices at Abbey Hey ({COMPANY_INFO.postcode}), our engineers deploy daily across Manchester, Salford, Trafford, Stockport, Tameside, Oldham, Rochdale, Bury, Bolton and Wigan.
              </p>
              <p className="text-sm text-[#475569] leading-relaxed">
                For housing associations and portfolio clients, our specialist 100A double-pole isolator installation service is also delivered nationwide.
              </p>
              <div className="pt-2">
                <a
                  href={COMPANY_INFO.telephoneHref}
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[8px] border border-[#DCE2E8] hover:border-[#0B1626] text-sm font-semibold text-[#0B1626] tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {COMPANY_INFO.telephoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <GreaterManchesterCoverageDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* Section 13 — Frequently Asked Questions */}
      <section className="bg-[#F6F7F9] py-16 sm:py-20 lg:py-24 border-t border-[#DCE2E8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <FaqAccordion
            items={HOMEPAGE_FAQS}
            heading="Frequently asked questions"
            intro="Clear answers on our electrical contracting scope, EICR compliance cycles, Epix certification and service coverage."
          />
        </div>
      </section>

      {/* Section 14 — Final Conversion Band */}
      <section className="bg-white py-16 sm:py-20 lg:py-24 border-t border-[#DCE2E8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="bg-[#0B1626] text-white rounded-2xl p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[42px] font-bold tracking-tight leading-[1.12]">
                Let&apos;s discuss your next electrical project.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                Speak with our Manchester contracting team about planned social housing programmes, commercial testing schedules or domestic installations.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/contact/')}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3.5 rounded-[9px] bg-[#F5C542] hover:bg-[#E5B32E] text-[#0B1626] font-semibold text-sm transition-colors"
              >
                <span>Submit a Project Enquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={COMPANY_INFO.telephoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3.5 rounded-[9px] bg-[#132438] hover:bg-[#1C334F] border border-white/20 text-white font-semibold text-sm transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Our Team</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
