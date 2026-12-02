import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/media';
import {
  COMPANY_INFO,
  CONTACT_FAQS,
  VERIFIED_TESTIMONIALS,
} from '../data/siteData';
import { ProgrammeScopeDraft } from '../components/EicrProgrammeOrganiser';
import { FaqAccordion } from '../components/FaqAccordion';
import { PolicyDocId } from '../components/Footer';
import { SiteImage } from '../components/SiteImage';
import { GreaterManchesterCoverageDiagram } from '../components/TechnicalVisuals';

export const CONTACT_PATHWAYS = [
  'Commercial project',
  'Social housing programme',
  'Electrical testing and compliance',
  'Domestic electrical enquiry',
  'Ventilation project',
  'Other electrical requirements',
] as const;

interface ContactPageProps {
  preselectedService?: string;
  programmeDraft?: ProgrammeScopeDraft | null;
  onOpenPolicy: (doc: PolicyDocId) => void;
}

interface FormState {
  fullName: string;
  organisation: string;
  email: string;
  telephone: string;
  customerType: string;
  pathway: string;
  location: string;
  propertyCount: string;
  timeframe: string;
  tenderScopeNotes: string;
  requirements: string;
  marketingOptIn: boolean;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  preselectedService,
  programmeDraft,
  onOpenPolicy,
}) => {
  const resolveInitialPathway = () => {
    if (programmeDraft?.servicePathway) return programmeDraft.servicePathway;
    if (preselectedService) {
      const lower = preselectedService.toLowerCase();
      if (lower.includes('housing')) return 'Social housing programme';
      if (lower.includes('testing') || lower.includes('eicr') || lower.includes('isolator') || lower.includes('pat') || lower.includes('emergency'))
        return 'Electrical testing and compliance';
      if (lower.includes('ventilation')) return 'Ventilation project';
      if (lower.includes('domestic')) return 'Domestic electrical enquiry';
      if (lower.includes('commercial')) return 'Commercial project';
    }
    return 'Commercial project';
  };

  const [form, setForm] = useState<FormState>({
    fullName: '',
    organisation: '',
    email: '',
    telephone: '',
    customerType: programmeDraft ? 'Housing Association / Local Authority' : 'Commercial Property / Facilities',
    pathway: resolveInitialPathway(),
    location: programmeDraft?.location ?? '',
    propertyCount: programmeDraft?.propertyCount ?? '',
    timeframe: programmeDraft?.timeframe ?? 'Within 1–3 months',
    tenderScopeNotes: programmeDraft
      ? `Asset mix: ${programmeDraft.propertyType}`
      : '',
    requirements: preselectedService && !programmeDraft
      ? `Enquiry regarding: ${preselectedService}`
      : '',
    marketingOptIn: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (programmeDraft) {
      setForm((prev) => ({
        ...prev,
        pathway: programmeDraft.servicePathway,
        customerType: 'Housing Association / Local Authority',
        location: programmeDraft.location,
        propertyCount: programmeDraft.propertyCount,
        timeframe: programmeDraft.timeframe,
        tenderScopeNotes: `Asset mix: ${programmeDraft.propertyType}`,
      }));
    } else if (preselectedService) {
      setForm((prev) => ({
        ...prev,
        pathway: resolveInitialPathway(),
        requirements: prev.requirements || `Enquiry regarding: ${preselectedService}`,
      }));
    }
  }, [preselectedService, programmeDraft]);

  const showPortfolioFields =
    form.pathway === 'Social housing programme' ||
    form.pathway === 'Commercial project' ||
    form.pathway === 'Electrical testing and compliance' ||
    form.pathway === 'Ventilation project';

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.telephone.trim() || form.telephone.replace(/\D/g, '').length < 9) {
      nextErrors.telephone = 'Please enter a valid UK contact telephone number.';
    }
    if (!form.location.trim()) {
      nextErrors.location = 'Please provide a project town or postcode.';
    }
    if (!form.requirements.trim() || form.requirements.trim().length < 12) {
      nextErrors.requirements = 'Please add a short summary of your electrical requirements.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Safe demo confirmation state — no personal data transmitted externally in prototype
    const demoId = `ME-DEMO-${String(Date.now()).slice(-5)}`;
    setSubmittedRef(demoId);
  };

  const loadSampleData = () => {
    setForm({
      fullName: 'Test Contact (Demo)',
      organisation: 'Greater Manchester Housing Group (Sample)',
      email: 'procurement.demo@example.co.uk',
      telephone: '0161 000 0199',
      customerType: 'Housing Association / Local Authority',
      pathway: 'Social housing programme',
      location: 'Manchester M18',
      propertyCount: '25–100 properties',
      timeframe: 'Within 1–3 months',
      tenderScopeNotes: 'Multi-property EICR cycle plus 100A double-pole isolator upgrades where absent.',
      requirements: 'Sample demonstration enquiry for annual EICR compliance and remedial works.',
      marketingOptIn: false,
    });
    setErrors({});
  };

  return (
    <div className="animate-panel-enter">
      {/* 1. Distinct Contact Hero */}
      <section className="bg-[#0B1626] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="font-mono text-xs text-[#F5C542] mb-4">
                  Contact &amp; Project Enquiries · Abbey Hey, Manchester
                </p>
                <h1 className="font-display text-[34px] sm:text-[46px] lg:text-[56px] font-bold tracking-tight leading-[1.08] text-white">
                  Tell us about your next project.
                </h1>
                <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-[60ch]">
                  Select your project pathway below to send structured requirements for commercial contracts, social housing compliance programmes, EICR testing, ventilation upgrades or domestic electrical work.
                </p>
              </div>

              {/* 2. Verified Direct Contact Strip */}
              <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
                <div>
                  <p className="font-mono text-xs text-slate-400">Telephone</p>
                  <a
                    href={COMPANY_INFO.telephoneHref}
                    className="mt-1 inline-flex items-center gap-2 font-semibold text-white hover:text-[#F5C542] tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#F5C542]" aria-hidden="true" />
                    <span>{COMPANY_INFO.telephoneDisplay}</span>
                  </a>
                </div>
                <div>
                  <p className="font-mono text-xs text-slate-400">Email</p>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="mt-1 inline-flex items-center gap-2 font-semibold text-white hover:text-[#F5C542] break-all"
                  >
                    <Mail className="w-4 h-4 text-[#F5C542] shrink-0" aria-hidden="true" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                </div>
                <div>
                  <p className="font-mono text-xs text-slate-400">Office</p>
                  <p className="mt-1 text-slate-200 text-xs leading-relaxed">
                    {COMPANY_INFO.addressLine1}, {COMPANY_INFO.postcode}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SiteImage
                asset={MEDIA_ASSETS.heroContactTeam}
                priority
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[260px]"
                className="rounded-[18px] border border-white/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Pathway Selection & Structured Project Enquiry Form */}
      <section id="commercial" className="bg-[#F6F7F9] py-16 sm:py-20 lg:py-24 border-b border-[#DCE2E8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8 bg-white border border-[#DCE2E8] rounded-2xl p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DCE2E8]">
                <div>
                  <p className="font-mono text-xs text-[#475569]">STEP 01 · SELECT ENQUIRY PATHWAY</p>
                  <h2 className="font-display text-2xl font-bold text-[#0B1626] mt-1">
                    Project &amp; Tender Enquiry Form
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={loadSampleData}
                  className="text-xs font-semibold text-[#0B1626] underline underline-offset-4 hover:text-[#132438]"
                >
                  Fill with clearly marked test data
                </button>
              </div>

              {/* 6-Pathway Interactive Selector */}
              <div className="mt-6">
                <p className="text-xs font-semibold text-[#0B1626] mb-3">Required Service Category</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {CONTACT_PATHWAYS.map((path) => {
                    const active = form.pathway === path;
                    return (
                      <button
                        key={path}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, pathway: path }))}
                        aria-pressed={active}
                        className={`min-h-[44px] px-4 py-2.5 rounded-[8px] border text-left text-xs sm:text-sm font-medium transition-colors ${
                          active
                            ? 'bg-[#0B1626] text-white border-[#0B1626] font-semibold'
                            : 'bg-[#F6F7F9] text-[#101827] border-[#DCE2E8] hover:border-[#0B1626]/40'
                        }`}
                      >
                        {path}
                      </button>
                    );
                  })}
                </div>
              </div>

              {submittedRef ? (
                <div
                  role="status"
                  className="mt-8 bg-[#F6F7F9] border border-[#DCE2E8] rounded-2xl p-6 sm:p-8 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#0B1626] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-xs text-[#475569] tabular-nums">
                        PROTOTYPE DEMO CONFIRMATION · {submittedRef}
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#0B1626] mt-1">
                        Enquiry structure validated (Demo State)
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    This prospective redesign prototype has validated your enquiry locally without transmitting personal details externally. In production WordPress deployment via Fluent Forms Free, this submission routes to Manchester Electrical&apos;s team inbox and optional CRM pipeline for <strong className="text-[#0B1626]">{form.pathway}</strong>.
                  </p>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#DCE2E8] text-xs">
                    <div>
                      <dt className="text-[#475569]">Contact</dt>
                      <dd className="font-semibold text-[#0B1626]">{form.fullName}</dd>
                    </div>
                    <div>
                      <dt className="text-[#475569]">Location</dt>
                      <dd className="font-semibold text-[#0B1626]">{form.location}</dd>
                    </div>
                    <div>
                      <dt className="text-[#475569]">Marketing Updates</dt>
                      <dd className="font-semibold text-[#0B1626]">
                        {form.marketingOptIn ? 'Opted in (separate consent)' : 'Transactional reply only'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#475569]">Preferred Timeframe</dt>
                      <dd className="font-semibold text-[#0B1626]">{form.timeframe}</dd>
                    </div>
                  </dl>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="min-h-[44px] px-5 py-2 rounded-[8px] bg-[#0B1626] text-white text-sm font-semibold hover:bg-[#132438]"
                    >
                      Submit Another Test Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-semibold text-[#0B1626] mb-1.5">
                        Full Name <span className="text-[#475569]">*</span>
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        aria-invalid={Boolean(errors.fullName)}
                        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[8px] border border-[#DCE2E8] bg-white text-sm text-[#101827]"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700 font-medium">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="c-org" className="block text-xs font-semibold text-[#0B1626] mb-1.5">
                        Company or Organisation <span className="text-[#475569] font-normal">(Optional)</span>
                      </label>
                      <input
                        id="c-org"
                        type="text"
                        value={form.organisation}
                        onChange={(e) => setForm({ ...form, organisation: e.target.value })}
                        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[8px] border border-[#DCE2E8] bg-white text-sm text-[#101827]"
                      />
                    </div>

                    <div>
                      <label htmlFor="c-email" className="block text-xs font-semibold text-[#0B1626] mb-1.5">
                        Email Address <span className="text-[#475569]">*</span>
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        aria-invalid={Boolean(errors.email)}
                        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[8px] border border-[#DCE2E8] bg-white text-sm text-[#101827]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700 font-medium">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="c-tel" className="block text-xs font-semibold text-[#0B1626] mb-1.5">
                        Telephone Number <span className="text-[#475569]">*</span>
                      </label>
                      <input
                        id="c-tel"
                        type="tel"
                        required
                        value={form.telephone}
                        onChange={(e) => setForm({ ...form, telephone: e.target.value })}
                        aria-invalid={Boolean(errors.telephone)}
                        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[8px] border border-[#DCE2E8] bg-white text-sm text-[#101827] tabular-nums"
                      />
                      {errors.telephone && (
                        <p className="mt-1 text-xs text-red-700 font-medium">{errors.telephone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="c-type" className="block text-xs font-semibold text-[#0B1626] mb-1.5">
                        Customer or Organisation Type
                      </label>
                      <select
                        id="c-type"
                        value={form.customerType}
                        onChange={(e) => setForm({ ...form, customerType: e.target.value })}
                        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[8px] border border-[#DCE2E8] bg-white text-sm text-[#101827]"
                      >
                        <option>Housing Association / Local Authority</option>
                        <option>Commercial Property / Facilities</option>
                        <option>Private Landlord / Letting Agent</option>
                        <option>Property Developer / Main Contractor</option>
                        <option>Homeowner / Domestic Customer</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="c-loc" className="block text-xs font-semibold text-[#0B1626] mb-1.5">
                        Project Location or Postcode <span className="text-[#475569]">*</span>
                      </label>
                      <input
                        id="c-loc"
                        type="text"
                        required
                        placeholder="e.g. Manchester M18 or Salford"
                        value={form.location}
                        onChange={(e) => setForm({ ...form, location: e.target.value })}
                        aria-invalid={Boolean(errors.location)}
                        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[8px] border border-[#DCE2E8] bg-white text-sm text-[#101827]"
                      />
                      {errors.location && (
                        <p className="mt-1 text-xs text-red-700 font-medium">{errors.location}</p>
                      )}
                    </div>
                  </div>

                  {/* Conditional B2B / Portfolio / Tender Fields */}
                  {showPortfolioFields && (
                    <div className="p-5 rounded-xl bg-[#F6F7F9] border border-[#DCE2E8] space-y-4">
                      <p className="font-mono text-xs text-[#0B1626]">
                        PORTFOLIO &amp; PROCUREMENT DETAILS (OPTIONAL)
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="c-count" className="block text-xs font-semibold text-[#0B1626] mb-1.5">
                            Approximate Properties or Sites
                          </label>
                          <input
                            id="c-count"
                            type="text"
                            placeholder="e.g. 40 flats or 1 commercial unit"
                            value={form.propertyCount}
                            onChange={(e) => setForm({ ...form, propertyCount: e.target.value })}
                            className="w-full min-h-[44px] px-3.5 py-2 rounded-[8px] border border-[#DCE2E8] bg-white text-sm text-[#101827]"
                          />
                        </div>
                        <div>
                          <label htmlFor="c-timeframe" className="block text-xs font-semibold text-[#0B1626] mb-1.5">
                            Preferred Project Timeframe
                          </label>
                          <select
                            id="c-timeframe"
                            value={form.timeframe}
                            onChange={(e) => setForm({ ...form, timeframe: e.target.value })}
                            className="w-full min-h-[44px] px-3.5 py-2 rounded-[8px] border border-[#DCE2E8] bg-white text-sm text-[#101827]"
                          >
                            <option>Immediate / urgent requirement</option>
                            <option>Within 1–3 months</option>
                            <option>3–6 months planned programme</option>
                            <option>Tender / framework planning</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label htmlFor="c-tender" className="block text-xs font-semibold text-[#0B1626] mb-1.5">
                          Procurement or Tender Reference Notes
                        </label>
                        <input
                          id="c-tender"
                          type="text"
                          placeholder="Outline tender framework, access protocols or reporting requirements (do not attach confidential files here)"
                          value={form.tenderScopeNotes}
                          onChange={(e) => setForm({ ...form, tenderScopeNotes: e.target.value })}
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-[8px] border border-[#DCE2E8] bg-white text-sm text-[#101827]"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label htmlFor="c-req" className="block text-xs font-semibold text-[#0B1626] mb-1.5">
                      Brief Description of Electrical Requirements <span className="text-[#475569]">*</span>
                    </label>
                    <textarea
                      id="c-req"
                      rows={4}
                      required
                      value={form.requirements}
                      onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                      aria-invalid={Boolean(errors.requirements)}
                      placeholder="Describe the work required, building type and any specific testing or installation priorities..."
                      className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#DCE2E8] bg-white text-sm text-[#101827]"
                    />
                    {errors.requirements && (
                      <p className="mt-1 text-xs text-red-700 font-medium">{errors.requirements}</p>
                    )}
                  </div>

                  {/* Separate Transactional Notice & Unchecked Optional Marketing Consent */}
                  <div className="pt-2 space-y-3">
                    <div className="flex items-start gap-3">
                      <input
                        id="c-marketing"
                        type="checkbox"
                        checked={form.marketingOptIn}
                        onChange={(e) => setForm({ ...form, marketingOptIn: e.target.checked })}
                        className="mt-1 w-4 h-4 accent-[#0B1626] cursor-pointer"
                      />
                      <label htmlFor="c-marketing" className="text-xs text-[#475569] leading-relaxed cursor-pointer">
                        Optional: Keep me informed about periodic electrical compliance reminders or service updates. You can withdraw consent at any time. (Submitting your project enquiry does not require opting in.)
                      </label>
                    </div>

                    <p className="text-xs text-[#475569] leading-relaxed">
                      Privacy information: {COMPANY_INFO.registeredName} uses the contact details above solely to respond to your project enquiry and prepare quotations. Do not enter sensitive personal data here. Review our{' '}
                      <button
                        type="button"
                        onClick={() => onOpenPolicy('privacy')}
                        className="text-[#0B1626] font-semibold underline underline-offset-2"
                      >
                        Privacy Information Notice
                      </button>
                      . Prototype note: this concept form runs in local demo mode and does not transmit data externally.
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center min-h-[52px] px-8 py-3.5 rounded-[9px] bg-[#F5C542] hover:bg-[#E5B32E] text-[#0B1626] font-semibold text-sm transition-colors"
                    >
                      Submit a Project Enquiry (Demo)
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Sidebar: What Happens Next + Direct Contact */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#0B1626] text-white rounded-2xl p-6 sm:p-8">
                <p className="font-mono text-xs text-[#F5C542] mb-2">ENQUIRY PROCESS</p>
                <h3 className="font-display text-xl font-bold mb-5">What happens next</h3>
                <ol className="space-y-4 text-sm text-slate-300">
                  <li>
                    <strong className="text-white block">1. Scope review &amp; triage</strong>
                    Your enquiry is categorised by sector (social housing, commercial, testing or domestic).
                  </li>
                  <li>
                    <strong className="text-white block">2. Technical follow-up</strong>
                    A relevant project lead contacts you to confirm property access, testing counts or site details.
                  </li>
                  <li>
                    <strong className="text-white block">3. Site visit &amp; proposal</strong>
                    Where required, we attend site and provide a free, no-obligation quotation.
                  </li>
                  <li>
                    <strong className="text-white block">4. Scheduled delivery &amp; Epix handover</strong>
                    Works proceed with risk assessments and certified NAPIT reporting.
                  </li>
                </ol>
              </div>

              <div className="bg-white border border-[#DCE2E8] rounded-2xl p-6 space-y-4 text-sm">
                <h3 className="font-display text-lg font-bold text-[#0B1626]">
                  Direct Manchester Office
                </h3>
                <div className="space-y-3 text-[#475569]">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#0B1626] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{COMPANY_INFO.fullAddress}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#0B1626] shrink-0" aria-hidden="true" />
                    <a
                      href={COMPANY_INFO.telephoneHref}
                      className="font-semibold text-[#0B1626] hover:underline tabular-nums"
                    >
                      {COMPANY_INFO.telephoneDisplay}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#0B1626] shrink-0" aria-hidden="true" />
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="font-semibold text-[#0B1626] hover:underline break-all"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </p>
                </div>
              </div>

              <blockquote className="bg-white border border-[#DCE2E8] rounded-2xl p-6 text-sm text-[#475569] leading-relaxed">
                &ldquo;{VERIFIED_TESTIMONIALS[2].quote}&rdquo;
                <footer className="mt-4 font-semibold text-[#0B1626] text-xs">
                  {VERIFIED_TESTIMONIALS[2].author} · {VERIFIED_TESTIMONIALS[2].role}
                </footer>
              </blockquote>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. Office Coverage Map & Enquiry FAQs */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <GreaterManchesterCoverageDiagram />
          </div>
          <div className="lg:col-span-6">
            <FaqAccordion
              items={CONTACT_FAQS}
              heading="Enquiry & quotation FAQs"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
