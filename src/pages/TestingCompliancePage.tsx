import React, { useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/media';
import {
  COMPANY_INFO,
  ISOLATOR_MODELS,
  PageSlug,
  TESTING_FAQS,
  VERIFIED_TESTIMONIALS,
} from '../data/siteData';
import { FaqAccordion } from '../components/FaqAccordion';
import { SiteImage } from '../components/SiteImage';
import { IsolatorEngineeringDiagram } from '../components/TechnicalVisuals';

interface TestingCompliancePageProps {
  onNavigate: (path: PageSlug, anchor?: string, preselectService?: string) => void;
}

const TESTING_SERVICES = [
  {
    id: 'eicr',
    title: 'Electrical Installation Condition Reports (EICRs)',
    audience: 'Social housing, private landlords, commercial & industrial estates',
    summary:
      'Thorough BS 7671 inspection and testing of fixed electrical installations to identify deterioration, defects or non-compliance using C1, C2, C3 and FI classification codes.',
    intervalNote:
      'Mandatory maximum 5-year cycle for private & social rented homes in England; typically 1–5 years for commercial premises based on building use.',
  },
  {
    id: 'periodic',
    title: 'NAPIT Periodic 5-Year Inspections',
    audience: 'Residential landlords, housing associations & property managers',
    summary:
      'Formal periodic inspection and testing issued on NAPIT-certified paperwork with clear schedule of test results and circuit charts.',
    intervalNote: 'Includes full circuit dead/live testing and protective device verification.',
  },
  {
    id: 'commercial-testing',
    title: 'Commercial & Industrial Testing',
    audience: 'Offices, retail, warehouses, workshops & communal facilities',
    summary:
      'Single-phase and three-phase distribution testing scheduled cleanly around operational hours to minimise disruption to staff or tenants.',
    intervalNote:
      'Inspection intervals aligned to IET Guidance Note 3 and site-specific risk assessments.',
  },
  {
    id: 'landlord-checks',
    title: 'Landlord Electrical Safety Certificates',
    audience: 'Private landlords, letting agents & HMO managers',
    summary:
      'Statutory Electrical Safety Standards inspection and certification delivered with clear reporting and prompt follow-up on any remedial items.',
    intervalNote:
      'Copies provided promptly for tenant distribution within statutory 28-day timeframes.',
  },
  {
    id: 'emergency-lighting',
    title: 'Emergency Lighting Inspection & Testing',
    audience: 'Commercial buildings, communal housing blocks & HMOs',
    summary:
      'Functional and duration testing of emergency escape luminaires and exit signage to confirm safe operation in mains failure scenarios.',
    intervalNote: 'Supports landlord and responsible-person fire safety compliance records.',
  },
  {
    id: 'pat-testing',
    title: 'Portable Appliance Testing (PAT)',
    audience: 'Offices, commercial workplaces & furnished rental properties',
    summary:
      'Combined visual inspection and electrical earth/insulation testing of portable and movable appliances with itemised asset pass/fail logs.',
    intervalNote: 'Clear asset register suitable for facilities and insurance documentation.',
  },
  {
    id: 'eic-part-p',
    title: 'Electrical Installation Certificates & Part P',
    audience: 'New circuits, consumer unit upgrades & notifiable domestic works',
    summary:
      'Formal BS 7671 Electrical Installation Certificates (EICs) and Building Control Part P compliance notifications issued via NAPIT.',
    intervalNote: 'Issued upon completion of new installations, rewires and board upgrades.',
  },
  {
    id: 'visual-remedials',
    title: 'Visual Inspections & Remedial Works',
    audience: 'Properties requiring post-EICR rectification or pre-purchase checks',
    summary:
      'Targeted rectification of C1, C2 and FI observations—including earthing/bonding upgrades, accessory replacements and RCD protection.',
    intervalNote: 'Documented with completion evidence for audit close-out.',
  },
];

export const TestingCompliancePage: React.FC<TestingCompliancePageProps> = ({ onNavigate }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('eicr');
  const activeService =
    TESTING_SERVICES.find((s) => s.id === selectedServiceId) ?? TESTING_SERVICES[0];

  return (
    <div className="animate-panel-enter">
      {/* 1. Distinct Technical Hero */}
      <section className="bg-[#0B1626] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="font-mono text-xs text-[#F5C542] mb-4">
                  BS 7671 18th Edition · NAPIT Certified Inspection &amp; Testing
                </p>
                <h1 className="font-display text-[34px] sm:text-[46px] lg:text-[56px] font-bold tracking-tight leading-[1.08] text-white">
                  Electrical testing and compliance you can depend on.
                </h1>
                <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-[60ch]">
                  From multi-property social housing EICR programmes to commercial periodic testing, emergency lighting checks and PAT schedules, we deliver thorough inspections and clear NAPIT certification.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('/contact/', undefined, 'Electrical testing and compliance')
                    }
                    className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3.5 rounded-[9px] bg-[#F5C542] hover:bg-[#E5B32E] text-[#0B1626] font-semibold text-sm transition-colors group"
                  >
                    <span>Discuss Your Testing Programme</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                  <a
                    href="#double-pole-isolators"
                    className="inline-flex items-center justify-center min-h-[52px] px-6 py-3.5 rounded-[9px] bg-[#132438] hover:bg-[#1B334F] border border-white/20 text-white font-semibold text-sm transition-colors"
                  >
                    100A Isolator Services
                  </a>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-300">
                <span>EICRs &amp; Periodic Reports</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>Emergency Lighting &amp; PAT</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>Epix Digital Certificates</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SiteImage
                asset={MEDIA_ASSETS.heroEicrTesting}
                priority
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px]"
                className="rounded-[18px] border border-white/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Accurate Regulatory & BS 7671 Guidance */}
      <section className="bg-[#F6F7F9] border-b border-[#DCE2E8] py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#475569] mb-2">UK COMPLIANCE FRAMEWORK</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1626] leading-snug">
                Inspection intervals matched to property type and risk.
              </h2>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-white border border-[#DCE2E8] rounded-xl p-5">
                <p className="font-mono text-xs text-[#0B1626] font-semibold">Max 5 Years</p>
                <h3 className="font-display text-base font-bold text-[#0B1626] mt-1">
                  Rented Residential Homes
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Private and social rented residential installations in England require periodic EICRs at intervals not exceeding 5 years (or sooner if noted on the report).
                </p>
              </div>
              <div className="bg-white border border-[#DCE2E8] rounded-xl p-5">
                <p className="font-mono text-xs text-[#0B1626] font-semibold">1–5 Years (Typical)</p>
                <h3 className="font-display text-base font-bold text-[#0B1626] mt-1">
                  Commercial &amp; Industrial
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Frequency depends on premises type and IET Guidance Note 3: commonly 5 years for offices/retail, 3 years for industrial sites, and 1 year for high-risk areas.
                </p>
              </div>
              <div className="bg-white border border-[#DCE2E8] rounded-xl p-5">
                <p className="font-mono text-xs text-[#0B1626] font-semibold">Within 28 Days</p>
                <h3 className="font-display text-base font-bold text-[#0B1626] mt-1">
                  Remedial Action Window
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Where an EICR identifies C1, C2 or FI items, statutory residential rules require remedial or investigative work within 28 days (or sooner if specified).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Testing & Certification Service Explorer */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs text-[#475569] mb-3">INSPECTION &amp; CERTIFICATION SERVICES</p>
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0B1626]">
              Comprehensive testing across fixed wiring, lighting and appliances.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex flex-col gap-2" role="tablist" aria-label="Testing services">
              {TESTING_SERVICES.map((srv) => {
                const active = srv.id === selectedServiceId;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedServiceId(srv.id)}
                    className={`w-full text-left px-5 py-4 rounded-xl border transition-colors ${
                      active
                        ? 'bg-[#0B1626] text-white border-[#0B1626]'
                        : 'bg-[#F6F7F9] text-[#0B1626] border-[#DCE2E8] hover:border-[#0B1626]/40'
                    }`}
                  >
                    <span className="font-display text-sm sm:text-base font-semibold block">
                      {srv.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              className="lg:col-span-7 bg-[#F6F7F9] border border-[#DCE2E8] rounded-2xl p-6 sm:p-8 lg:p-10"
            >
              <p className="font-mono text-xs text-[#475569] mb-2">SELECTED SERVICE SPECIFICATION</p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1626]">
                {activeService.title}
              </h3>
              <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
                {activeService.summary}
              </p>

              <div className="mt-6 pt-6 border-t border-[#DCE2E8] space-y-3 text-sm">
                <p>
                  <strong className="text-[#0B1626]">Designed for:</strong>{' '}
                  <span className="text-[#475569]">{activeService.audience}</span>
                </p>
                <p>
                  <strong className="text-[#0B1626]">Compliance note:</strong>{' '}
                  <span className="text-[#475569]">{activeService.intervalNote}</span>
                </p>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact/', undefined, activeService.title)}
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-[9px] bg-[#F5C542] hover:bg-[#E5B32E] text-[#0B1626] font-semibold text-sm transition-colors"
                >
                  <span>Request a Quotation for {activeService.title.split('(')[0].trim()}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Five-Stage BS 7671 Inspection Process & Classification Codes */}
      <section className="bg-[#0B1626] text-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-[#F5C542] mb-3">ON-SITE METHODOLOGY</p>
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight">
              What happens during an EICR inspection.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              {
                step: '01',
                title: 'Visual Inspection',
                desc: 'Check enclosures, accessories, earthing, bonding and labelling for wear or thermal damage.',
              },
              {
                step: '02',
                title: 'Dead Circuit Testing',
                desc: 'Verify protective conductor continuity, ring final continuity, insulation resistance and polarity.',
              },
              {
                step: '03',
                title: 'Live Supply Testing',
                desc: 'Measure earth fault loop impedance (Zs/Ze), prospective fault current and RCD disconnection times.',
              },
              {
                step: '04',
                title: 'Observation Coding',
                desc: 'Classify any deficiencies clearly under BS 7671 codes: C1, C2, C3 or Further Investigation (FI).',
              },
              {
                step: '05',
                title: 'NAPIT Certification',
                desc: 'Issue signed EICR documentation and upload digital copies alongside job photos via Epix.',
              },
            ].map((item) => (
              <div key={item.step} className="bg-[#132438] border border-white/10 rounded-xl p-5">
                <span className="font-mono text-xs text-[#F5C542] tabular-nums">Step {item.step}</span>
                <h3 className="font-display text-base font-bold text-white mt-2">{item.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Code Legend */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
            {[
              { code: 'C1', label: 'Danger present — immediate risk of injury; urgent action required.' },
              { code: 'C2', label: 'Potentially dangerous — urgent remedial action required.' },
              { code: 'FI', label: 'Further investigation required without delay.' },
              { code: 'C3', label: 'Improvement recommended — installation remains safe for continued use.' },
            ].map((c) => (
              <div key={c.code} className="bg-white/5 border border-white/10 rounded-lg p-4">
                <span className="font-mono font-bold text-[#F5C542]">{c.code}</span>
                <p className="mt-1 text-slate-300 leading-relaxed">{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Specialist 100A Double-Pole Isolators Section (#double-pole-isolators) */}
      <section id="double-pole-isolators" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-xs text-[#475569]">SPECIALIST ISOLATION WORKS</p>
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0B1626] leading-[1.15]">
                100A double-pole isolators and DNO cut-out isolation.
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                Only appropriately authorised personnel may remove a Distribution Network Operator (DNO) main supply cut-out fuse. Tampering with unmetered cut-outs without authorisation is hazardous and unlawful.
              </p>
              <p className="text-base text-[#475569] leading-relaxed">
                Manchester Electrical is SIP-registered and DNO-authorised for cut-out removal by individually authorised operatives installing 100A double-pole isolators and resealing with individually identifiable sealing equipment—completing more than 12,000 installations over five+ years nationwide.
              </p>
              <SiteImage
                asset={MEDIA_ASSETS.featureIsolator}
                aspectClass="aspect-[4/3]"
                className="rounded-2xl border border-[#DCE2E8]"
                showCaption
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <IsolatorEngineeringDiagram />

              <div className="bg-[#F6F7F9] border border-[#DCE2E8] rounded-2xl p-6 sm:p-8">
                <h3 className="font-display text-lg font-bold text-[#0B1626] mb-4">
                  Supported Isolator Configurations
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ISOLATOR_MODELS.map((m) => (
                    <div key={m.model} className="bg-white border border-[#DCE2E8] rounded-xl p-4">
                      <p className="font-display font-bold text-sm text-[#0B1626]">{m.model}</p>
                      <p className="font-mono text-xs text-[#475569] mt-0.5">{m.poles}</p>
                      <p className="mt-2 text-xs text-[#475569] leading-relaxed">{m.application}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Epix Feedback & Certificate Access */}
      <section className="bg-[#F6F7F9] py-16 sm:py-20 border-y border-[#DCE2E8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#475569] mb-2">DIGITAL REPORTING</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1626] leading-snug">
                Fast certificate retrieval via Epix.
              </h2>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                Clients can inspect job records, review photographic evidence and download NAPIT certificates directly when audit teams or compliance officers need them.
              </p>
            </div>
            <blockquote className="lg:col-span-7 bg-white border border-[#DCE2E8] rounded-2xl p-7 sm:p-9">
              <p className="text-base sm:text-lg text-[#101827] leading-relaxed">
                &ldquo;{VERIFIED_TESTIMONIALS[1].quote}&rdquo;
              </p>
              <footer className="mt-5 pt-4 border-t border-[#DCE2E8] text-sm font-semibold text-[#0B1626]">
                {VERIFIED_TESTIMONIALS[1].author} · {VERIFIED_TESTIMONIALS[1].role}
                {VERIFIED_TESTIMONIALS[1].organisation
                  ? ` (${VERIFIED_TESTIMONIALS[1].organisation})`
                  : ''}
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* 7. Testing FAQs & Final CTA */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <FaqAccordion
            items={TESTING_FAQS}
            heading="Electrical testing & compliance FAQs"
            intro="Clear guidance on commercial EICR frequency, inspection testing steps and certification."
          />

          <div className="mt-16 bg-[#0B1626] text-white rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Schedule an EICR or commercial testing assessment.
              </h2>
              <p className="mt-3 text-slate-300 text-base">
                Speak with our qualified engineers to plan single-site testing or multi-property compliance cycles.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onNavigate('/contact/', undefined, 'Electrical testing and compliance')
                }
                className="inline-flex items-center gap-2 min-h-[50px] px-6 py-3 rounded-[9px] bg-[#F5C542] hover:bg-[#E5B32E] text-[#0B1626] font-semibold text-sm transition-colors"
              >
                <span>Request Testing Quotation</span>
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
