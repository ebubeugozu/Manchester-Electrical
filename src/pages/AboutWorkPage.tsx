import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/media';
import {
  ACCREDITATIONS,
  COMPANY_INFO,
  PageSlug,
  PROJECT_EXPERIENCE,
  VERIFIED_TESTIMONIALS,
} from '../data/siteData';
import { MonogramSvg } from '../components/BrandMark';
import { PolicyDocId } from '../components/Footer';
import { SiteImage } from '../components/SiteImage';
import { EpixWorkflowDiagram } from '../components/TechnicalVisuals';

interface AboutWorkPageProps {
  onNavigate: (path: PageSlug, anchor?: string, preselectService?: string) => void;
  onOpenPolicy: (doc: PolicyDocId) => void;
}

export const AboutWorkPage: React.FC<AboutWorkPageProps> = ({ onNavigate, onOpenPolicy }) => {
  return (
    <div className="animate-panel-enter">
      {/* 1. Editorial Hero */}
      <section className="bg-[#0B1626] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="font-mono text-xs text-[#F5C542] mb-4">
                  About &amp; Our Work · Established 2014 · Greater Manchester
                </p>
                <h1 className="font-display text-[34px] sm:text-[46px] lg:text-[56px] font-bold tracking-tight leading-[1.08] text-white">
                  Safety-led electrical contracting built on long-term partnerships.
                </h1>
                <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-[60ch]">
                  Operating from Abbey Hey in Manchester, {COMPANY_INFO.registeredName} delivers social housing compliance programmes, commercial electrical engineering, periodic testing and domestic installations across the North West.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact/', undefined, 'Commercial project')}
                    className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3.5 rounded-[9px] bg-[#F5C542] hover:bg-[#E5B32E] text-[#0B1626] font-semibold text-sm transition-colors group"
                  >
                    <span>Discuss a Commercial Project</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                  <a
                    href="#project-experience"
                    className="inline-flex items-center justify-center min-h-[52px] px-6 py-3.5 rounded-[9px] bg-[#132438] hover:bg-[#1B334F] border border-white/20 text-white font-semibold text-sm transition-colors"
                  >
                    Explore Project Experience
                  </a>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-300 tabular-nums">
                <span>Company No. {COMPANY_INFO.companyNumber}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>SIC {COMPANY_INFO.sicCode}</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SiteImage
                asset={MEDIA_ASSETS.heroAboutEngineering}
                priority
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px]"
                className="rounded-[18px] border border-white/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Profile & Verified Corporate Facts */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#475569] leading-relaxed">
              <p className="font-mono text-xs text-[#475569]">COMPANY PROFILE</p>
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0B1626] leading-[1.15]">
                Established local expertise with commercial-grade compliance systems.
              </h2>
              <p>
                Founded in {COMPANY_INFO.tradingSince} and incorporated as {COMPANY_INFO.registeredName} in November 2019, Manchester Electrical has grown from dependable domestic and commercial contracting into a trusted partner for housing associations and asset management teams.
              </p>
              <p>
                Our engineers handle everything from everyday repairs, lighting upgrades and full property rewires to large-scale multi-property EICR rollouts, electric radiator replacements and DNO-authorised 100A double-pole isolator installations.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#F6F7F9] border border-[#DCE2E8] rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-[#0B1626] mb-4">
                Verified Corporate Record
              </h3>
              <dl className="divide-y divide-[#DCE2E8] text-sm">
                {[
                  { label: 'Trading Name', value: COMPANY_INFO.tradingName },
                  { label: 'Registered Entity', value: COMPANY_INFO.registeredName },
                  { label: 'Companies House No.', value: COMPANY_INFO.companyNumber },
                  { label: 'Trading History', value: `Established ${COMPANY_INFO.tradingSince}` },
                  { label: 'Headquarters', value: COMPANY_INFO.fullAddress },
                  { label: 'Primary Telephone', value: COMPANY_INFO.telephoneDisplay },
                ].map((row) => (
                  <div key={row.label} className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#475569]">{row.label}</dt>
                    <dd className="font-semibold text-[#0B1626] sm:text-right tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission, Approach & Five Core Values */}
      <section className="bg-[#F6F7F9] py-16 sm:py-20 lg:py-24 border-y border-[#DCE2E8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-[#475569] mb-3">MISSION &amp; OPERATING VALUES</p>
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0B1626]">
              Five principles guiding every site visit and contract.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              {
                title: 'Safety',
                desc: 'Safety is our first and most important policy—protecting residents, clients, engineers and the public through rigorous site risk assessments.',
              },
              {
                title: 'Sustainability',
                desc: 'Supporting long-term housing stock resilience through energy-efficient lighting, modern heating upgrades and effective ventilation.',
              },
              {
                title: 'Integrity',
                desc: 'Transparent quotations, honest technical advice and ethical UK supply-chain practices backed by our annual Modern Slavery Statement.',
              },
              {
                title: 'Quality',
                desc: 'Workmanship executed to BS 7671 18th Edition standards, verified via NAPIT documentation and independent client audits.',
              },
              {
                title: 'Reliability',
                desc: 'Consistent attendance, clear communication with surveyors and minimal disruption inside occupied residential or commercial premises.',
              },
            ].map((val, idx) => (
              <div key={val.title} className="bg-white border border-[#DCE2E8] rounded-2xl p-6">
                <span className="font-mono text-xs text-[#475569] tabular-nums">0{idx + 1}.</span>
                <h3 className="font-display text-lg font-bold text-[#0B1626] mt-2">{val.title}</h3>
                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Documented Project Experience Showcase */}
      <section id="project-experience" className="bg-white py-16 sm:py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs text-[#475569] mb-3">VERIFIED WORK PORTFOLIO</p>
              <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[42px] font-bold tracking-tight text-[#0B1626] leading-[1.12]">
                Documented contract experience across housing and compliance.
              </h2>
              <p className="mt-4 text-base text-[#475569] leading-relaxed">
                Every entry below reflects documented contract categories and verified feedback published by Manchester Electrical clients. Illustrative engineering photography accompanies service descriptions without representing specific client sites.
              </p>
            </div>
            <div className="lg:col-span-6">
              <SiteImage
                asset={MEDIA_ASSETS.heroCommercial}
                aspectClass="aspect-[16/9]"
                className="rounded-2xl border border-[#DCE2E8]"
                showCaption
              />
            </div>
          </div>

          <div className="space-y-6">
            {PROJECT_EXPERIENCE.map((project, idx) => (
              <article
                key={project.id}
                className="bg-[#F6F7F9] border border-[#DCE2E8] rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs text-[#475569] tabular-nums">
                    Case Record 0{idx + 1} · {project.category}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1626] mt-2 leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#101827]">{project.clientType}</p>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
                  <div>
                    <h4 className="font-semibold text-[#0B1626] mb-1.5">Client Requirements</h4>
                    <p className="text-[#475569] leading-relaxed">{project.scopeSummary}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0B1626] mb-1.5">Delivery &amp; Reporting</h4>
                    <p className="text-[#475569] leading-relaxed">{project.deliveryApproach}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0B1626] mb-1.5">Verified Feedback</h4>
                    <p className="text-[#101827] leading-relaxed">{project.outcomeReference}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Accreditations & Epix Transparency */}
      <section className="bg-[#0B1626] text-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACCREDITATIONS.map((acc) => (
              <div key={acc.code} className="bg-[#132438] border border-white/10 rounded-xl p-6">
                <p className="font-mono text-xs text-[#F5C542]">{acc.code}</p>
                <h3 className="font-display text-lg font-bold text-white mt-2">{acc.name}</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{acc.detail}</p>
              </div>
            ))}
          </div>

          <EpixWorkflowDiagram />
        </div>
      </section>

      {/* 6. Brand Identity & Optional M·E Monogram Concept */}
      <section className="bg-[#F6F7F9] py-16 sm:py-20 lg:py-24 border-b border-[#DCE2E8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-xs text-[#475569]">PROSPECTIVE BRAND CONCEPT</p>
              <h2 className="font-display text-[28px] sm:text-[34px] font-bold tracking-tight text-[#0B1626] leading-[1.15]">
                Preserving Manchester Electrical&apos;s identity with a precision M·E monogram option.
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                As part of this prospective redesign concept, we retain the established Manchester Electrical trading name and clarity while presenting an optional architectural monogram built from geometric busbar forms of M and E.
              </p>
              <p className="text-sm text-[#475569] leading-relaxed">
                Designed to remain crisp at favicon scale, on vehicle liveries, workwear embroidery and NAPIT paperwork—avoiding cliché lightning bolts or lightbulbs. Offered strictly as an optional concept alongside the company&apos;s existing brand identity.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-3 gap-4">
              <div className="bg-[#0B1626] rounded-2xl p-6 flex flex-col items-center justify-center gap-3 text-white border border-[#1E334D]">
                <MonogramSvg variant="dark" className="w-14 h-14" />
                <span className="font-mono text-xs text-slate-300">Primary Navy</span>
              </div>
              <div className="bg-white rounded-2xl p-6 flex flex-col items-center justify-center gap-3 text-[#0B1626] border border-[#DCE2E8]">
                <MonogramSvg variant="light" className="w-14 h-14 border border-[#DCE2E8] rounded-lg" />
                <span className="font-mono text-xs text-[#475569]">Light Surface</span>
              </div>
              <div className="bg-white rounded-2xl p-6 flex flex-col items-center justify-center gap-3 text-[#101827] border border-[#DCE2E8]">
                <MonogramSvg variant="monochrome" className="w-14 h-14" />
                <span className="font-mono text-xs text-[#475569]">Monochrome</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Testimonials, Health & Safety & Company Policies */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1626] mb-8">
              Client endorsements
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VERIFIED_TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.id}
                  className="bg-[#F6F7F9] border border-[#DCE2E8] rounded-2xl p-6 flex flex-col justify-between"
                >
                  <p className="text-sm text-[#475569] leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                  <footer className="mt-5 pt-4 border-t border-[#DCE2E8]">
                    <p className="font-display font-bold text-sm text-[#0B1626]">{t.author}</p>
                    <p className="text-xs text-[#475569] mt-0.5">
                      {t.role}
                      {t.organisation ? ` · ${t.organisation}` : ''}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-10 border-t border-[#DCE2E8]">
            <div className="lg:col-span-6 space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#0B1626]">
                Health, safety &amp; corporate governance
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                Every installation and testing project is supported by risk assessments tailored to the property environment, safe isolation procedures (SIP) and transparent corporate governance policies.
              </p>
            </div>
            <div className="lg:col-span-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenPolicy('modern-slavery')}
                className="min-h-[46px] px-5 py-2.5 rounded-[8px] border border-[#DCE2E8] hover:border-[#0B1626] text-sm font-semibold text-[#0B1626] transition-colors"
              >
                Modern Slavery Statement
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('privacy')}
                className="min-h-[46px] px-5 py-2.5 rounded-[8px] border border-[#DCE2E8] hover:border-[#0B1626] text-sm font-semibold text-[#0B1626] transition-colors"
              >
                Privacy Policy Draft
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('cookies')}
                className="min-h-[46px] px-5 py-2.5 rounded-[8px] border border-[#DCE2E8] hover:border-[#0B1626] text-sm font-semibold text-[#0B1626] transition-colors"
              >
                Cookie Policy
              </button>
            </div>
          </div>

          {/* Closing CTA */}
          <div className="bg-[#0B1626] text-white rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Ready to discuss an upcoming contract or property programme?
              </h2>
              <p className="mt-3 text-slate-300 text-base">
                Speak directly with our Manchester office to arrange a scope discussion or site survey.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/contact/', undefined, 'Commercial project')}
                className="inline-flex items-center gap-2 min-h-[50px] px-6 py-3 rounded-[9px] bg-[#F5C542] hover:bg-[#E5B32E] text-[#0B1626] font-semibold text-sm transition-colors"
              >
                <span>Discuss a Commercial Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={COMPANY_INFO.telephoneHref}
                className="inline-flex items-center gap-2 min-h-[50px] px-6 py-3 rounded-[9px] bg-[#132438] border border-white/20 text-white font-semibold text-sm tabular-nums"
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
