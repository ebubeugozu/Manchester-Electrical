import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export interface ProgrammeScopeDraft {
  servicePathway: string;
  propertyCount: string;
  propertyType: string;
  location: string;
  timeframe: string;
}

interface EicrProgrammeOrganiserProps {
  onProceedToEnquiry: (draft: ProgrammeScopeDraft) => void;
}

/**
 * Lightweight scope organiser helping housing associations & asset managers
 * structure an EICR or compliance programme enquiry. Does NOT invent pricing
 * or statutory legal deadlines.
 */
export const EicrProgrammeOrganiser: React.FC<EicrProgrammeOrganiserProps> = ({
  onProceedToEnquiry,
}) => {
  const [propertyCount, setPropertyCount] = useState('25–100 properties');
  const [propertyType, setPropertyType] = useState('Mixed residential housing stock');
  const [location, setLocation] = useState('Greater Manchester');
  const [timeframe, setTimeframe] = useState('Within 1–3 months');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onProceedToEnquiry({
      servicePathway: 'Social housing programme',
      propertyCount,
      propertyType,
      location: location.trim() || 'Greater Manchester',
      timeframe,
    });
  };

  return (
    <div className="bg-white border border-[#DCE2E8] rounded-2xl p-6 sm:p-8 lg:p-10">
      <div className="max-w-2xl mb-6">
        <p className="font-mono text-xs text-[#475569]">PROGRAMME SCOPE ORGANISER</p>
        <h3 className="font-display text-2xl sm:text-[28px] font-bold text-[#0B1626] mt-1">
          Outline Your EICR or Compliance Programme
        </h3>
        <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
          Select your portfolio parameters below to prefill a structured enquiry for our electrical compliance team. Site-specific quotations are prepared following scope review.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="org-count" className="block text-xs font-semibold text-[#0B1626] mb-1.5">
            Approximate Property Count
          </label>
          <select
            id="org-count"
            value={propertyCount}
            onChange={(e) => setPropertyCount(e.target.value)}
            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[8px] border border-[#DCE2E8] bg-[#F6F7F9] text-sm text-[#101827]"
          >
            <option value="1–24 properties">1–24 properties</option>
            <option value="25–100 properties">25–100 properties</option>
            <option value="101–500 properties">101–500 properties</option>
            <option value="500+ properties">500+ properties</option>
          </select>
        </div>

        <div>
          <label htmlFor="org-type" className="block text-xs font-semibold text-[#0B1626] mb-1.5">
            Property or Asset Type
          </label>
          <select
            id="org-type"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[8px] border border-[#DCE2E8] bg-[#F6F7F9] text-sm text-[#101827]"
          >
            <option value="Mixed residential housing stock">Mixed residential housing stock</option>
            <option value="Flats & communal blocks">Flats &amp; communal blocks</option>
            <option value="Supported or sheltered housing">Supported or sheltered housing</option>
            <option value="Commercial / industrial premises">Commercial / industrial premises</option>
          </select>
        </div>

        <div>
          <label htmlFor="org-location" className="block text-xs font-semibold text-[#0B1626] mb-1.5">
            Area or Postcode Prefix
          </label>
          <input
            id="org-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Greater Manchester / M18"
            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[8px] border border-[#DCE2E8] bg-[#F6F7F9] text-sm text-[#101827]"
          />
        </div>

        <div>
          <label htmlFor="org-timeframe" className="block text-xs font-semibold text-[#0B1626] mb-1.5">
            Preferred Start Window
          </label>
          <select
            id="org-timeframe"
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[8px] border border-[#DCE2E8] bg-[#F6F7F9] text-sm text-[#101827]"
          >
            <option value="Immediate / urgent compliance">Immediate / urgent compliance</option>
            <option value="Within 1–3 months">Within 1–3 months</option>
            <option value="3–6 months planned cycle">3–6 months planned cycle</option>
            <option value="Tender / framework planning">Tender / framework planning</option>
          </select>
        </div>

        <div className="sm:col-span-2 lg:col-span-4 pt-2 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#475569]">
            Helps structure your enquiry without generating automated or unverified pricing estimates.
          </p>
          <button
            type="submit"
            className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-[9px] bg-[#F5C542] hover:bg-[#E5B32E] text-[#0B1626] font-semibold text-sm transition-colors group"
          >
            <span>Transfer Scope to Project Enquiry</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
};
