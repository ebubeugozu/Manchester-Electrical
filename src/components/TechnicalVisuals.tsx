import React from 'react';
import { COMPANY_INFO } from '../data/siteData';

/**
 * Abstract technical workflow diagram for Epix project visibility.
 * Does NOT fabricate an Epix UI screenshot or live dashboard.
 */
export const EpixWorkflowDiagram: React.FC = () => (
  <div className="bg-[#0B1626] text-white rounded-2xl border border-[#1E334D] p-6 sm:p-8">
    <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-white/10">
      <div>
        <p className="font-mono text-xs text-[#F5C542]">OPERATIONAL WORKFLOW</p>
        <h3 className="font-display text-lg font-semibold text-white mt-1">
          Epix Evidence &amp; Certificate Lifecycle
        </h3>
      </div>
      <span className="text-xs text-slate-300 font-mono">BS 7671 · NAPIT Records</span>
    </div>

    <svg
      viewBox="0 0 640 190"
      className="w-full h-auto"
      role="img"
      aria-label="Four-stage Epix job management flow: Job Allocation, On-Site Evidence, Certification Issue, and Client Portal Retrieval"
    >
      {/* Connection bus line */}
      <line x1="70" y1="54" x2="570" y2="54" stroke="#2D4663" strokeWidth="2" />
      <line x1="70" y1="54" x2="410" y2="54" stroke="#F5C542" strokeWidth="2" strokeDasharray="6 4" />

      {/* Stage 1 */}
      <g transform="translate(16, 16)">
        <rect width="136" height="148" rx="10" fill="#132438" stroke="#2A425E" />
        <circle cx="24" cy="38" r="11" fill="#F5C542" />
        <text x="24" y="42" textAnchor="middle" fill="#0B1626" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">01</text>
        <text x="16" y="76" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="Manrope, sans-serif">Job Allocation</text>
        <text x="16" y="98" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">Property scheduled</text>
        <text x="16" y="114" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">&amp; resident notified</text>
      </g>

      {/* Stage 2 */}
      <g transform="translate(172, 16)">
        <rect width="136" height="148" rx="10" fill="#132438" stroke="#2A425E" />
        <circle cx="24" cy="38" r="11" fill="#F5C542" />
        <text x="24" y="42" textAnchor="middle" fill="#0B1626" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">02</text>
        <text x="16" y="76" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="Manrope, sans-serif">Site Evidence</text>
        <text x="16" y="98" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">Staged installation</text>
        <text x="16" y="114" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">&amp; seal photographs</text>
      </g>

      {/* Stage 3 */}
      <g transform="translate(328, 16)">
        <rect width="136" height="148" rx="10" fill="#132438" stroke="#2A425E" />
        <circle cx="24" cy="38" r="11" fill="#F5C542" />
        <text x="24" y="42" textAnchor="middle" fill="#0B1626" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">03</text>
        <text x="16" y="76" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="Manrope, sans-serif">NAPIT Certs</text>
        <text x="16" y="98" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">EICR, EIC &amp; Part P</text>
        <text x="16" y="114" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">records verified</text>
      </g>

      {/* Stage 4 */}
      <g transform="translate(484, 16)">
        <rect width="140" height="148" rx="10" fill="#132438" stroke="#F5C542" strokeOpacity="0.65" />
        <circle cx="24" cy="38" r="11" fill="#F5C542" />
        <text x="24" y="42" textAnchor="middle" fill="#0B1626" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">04</text>
        <text x="16" y="76" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="Manrope, sans-serif">Client Access</text>
        <text x="16" y="98" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">Download PDFs &amp;</text>
        <text x="16" y="114" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">audit trail anytime</text>
      </g>
    </svg>
  </div>
);

/**
 * Lightweight technical vector coverage map of Greater Manchester & Abbey Hey HQ.
 */
export const GreaterManchesterCoverageDiagram: React.FC = () => (
  <div className="bg-[#F6F7F9] border border-[#DCE2E8] rounded-2xl p-6 sm:p-8">
    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
      <div>
        <p className="font-mono text-xs text-[#475569]">SERVICE TERRITORY</p>
        <h3 className="font-display text-lg font-bold text-[#0B1626] mt-0.5">
          Greater Manchester &amp; North West Coverage
        </h3>
      </div>
      <span className="font-mono text-xs text-[#0B1626] font-medium">HQ: M18 8QU</span>
    </div>

    <svg
      viewBox="0 0 540 300"
      className="w-full h-auto rounded-xl bg-[#0B1626] border border-[#1E334D]"
      role="img"
      aria-label="Schematic service map centred on Manchester Electrical headquarters at Abbey Hey M18 8QU covering Greater Manchester boroughs"
    >
      {/* Subtle coordinate grid */}
      <defs>
        <pattern id="gridLines" width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#182B44" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="540" height="300" fill="url(#gridLines)" />

      {/* Concentric coverage rings */}
      <circle cx="290" cy="155" r="120" fill="none" stroke="#243D5C" strokeWidth="1.5" strokeDasharray="5 5" />
      <circle cx="290" cy="155" r="72" fill="#132438" fillOpacity="0.55" stroke="#31527A" strokeWidth="1.5" />

      {/* Radial arterial corridors */}
      <line x1="290" y1="155" x2="180" y2="75" stroke="#2D4663" strokeWidth="1.5" />
      <line x1="290" y1="155" x2="365" y2="72" stroke="#2D4663" strokeWidth="1.5" />
      <line x1="290" y1="155" x2="430" y2="145" stroke="#2D4663" strokeWidth="1.5" />
      <line x1="290" y1="155" x2="360" y2="235" stroke="#2D4663" strokeWidth="1.5" />
      <line x1="290" y1="155" x2="175" y2="225" stroke="#2D4663" strokeWidth="1.5" />
      <line x1="290" y1="155" x2="145" y2="148" stroke="#2D4663" strokeWidth="1.5" />

      {/* Borough nodes */}
      {[
        { x: 180, y: 75, label: 'Bolton & Bury' },
        { x: 365, y: 72, label: 'Rochdale & Oldham' },
        { x: 430, y: 145, label: 'Tameside' },
        { x: 360, y: 235, label: 'Stockport' },
        { x: 175, y: 225, label: 'Trafford' },
        { x: 145, y: 148, label: 'Salford & Wigan' },
      ].map((node) => (
        <g key={node.label}>
          <circle cx={node.x} cy={node.y} r="4.5" fill="#94A3B8" />
          <text
            x={node.x}
            y={node.y - 10}
            textAnchor="middle"
            fill="#E2E8F0"
            fontSize="11"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {node.label}
          </text>
        </g>
      ))}

      {/* Manchester City Centre */}
      <circle cx="242" cy="152" r="5" fill="#FFFFFF" />
      <text x="234" y="172" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Manrope, sans-serif">
        Manchester City
      </text>

      {/* HQ Marker Abbey Hey M18 */}
      <circle cx="290" cy="155" r="10" fill="#F5C542" fillOpacity="0.25" />
      <circle cx="290" cy="155" r="5.5" fill="#F5C542" />
      <rect x="299" y="138" width="128" height="36" rx="6" fill="#0B1626" stroke="#F5C542" strokeOpacity="0.6" />
      <text x="309" y="153" fill="#F5C542" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
        HEADQUARTERS
      </text>
      <text x="309" y="167" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Manrope, sans-serif">
        Abbey Hey · M18 8QU
      </text>
    </svg>

    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-sm">
      <p className="text-[#475569]">{COMPANY_INFO.fullAddress}</p>
      <a
        href={COMPANY_INFO.mapsDirectionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 font-semibold text-[#0B1626] hover:text-[#132438] underline underline-offset-4 whitespace-nowrap"
      >
        Open Directions in Google Maps
      </a>
    </div>
  </div>
);

/**
 * Technical schematic for 100A Double-Pole Isolator & DNO Safe Isolation path.
 */
export const IsolatorEngineeringDiagram: React.FC = () => (
  <div className="bg-white border border-[#DCE2E8] rounded-2xl p-6 sm:p-8">
    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
      <div>
        <p className="font-mono text-xs text-[#475569]">SAFE ISOLATION ARCHITECTURE</p>
        <h3 className="font-display text-lg font-bold text-[#0B1626] mt-0.5">
          DNO Cut-Out to Consumer Unit Isolation Chain
        </h3>
      </div>
      <span className="font-mono text-xs text-[#0B1626]">BS 7671 · SIP Traceable</span>
    </div>

    <svg
      viewBox="0 0 600 175"
      className="w-full h-auto"
      role="img"
      aria-label="Schematic showing DNO Incoming Cut-Out Fuse, Traceable Security Seal, 100A Double-Pole Isolator, and Consumer Unit"
    >
      {/* Incoming Supply Line */}
      <line x1="20" y1="82" x2="580" y2="82" stroke="#0B1626" strokeWidth="4" />

      {/* Block 1: DNO Cut-out */}
      <g transform="translate(24, 34)">
        <rect width="122" height="96" rx="8" fill="#F6F7F9" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="12" y="26" fill="#475569" fontSize="10" fontFamily="IBM Plex Mono, monospace">STAGE 01</text>
        <text x="12" y="46" fill="#0B1626" fontSize="12" fontWeight="700" fontFamily="Manrope, sans-serif">DNO Cut-Out</text>
        <text x="12" y="64" fill="#475569" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">Authorised removal</text>
        <text x="12" y="80" fill="#475569" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">&amp; unique seal ID</text>
      </g>

      {/* Block 2: Meter */}
      <g transform="translate(166, 34)">
        <rect width="116" height="96" rx="8" fill="#F6F7F9" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="12" y="26" fill="#475569" fontSize="10" fontFamily="IBM Plex Mono, monospace">STAGE 02</text>
        <text x="12" y="46" fill="#0B1626" fontSize="12" fontWeight="700" fontFamily="Manrope, sans-serif">Supply Meter</text>
        <text x="12" y="64" fill="#475569" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">25mm² double-</text>
        <text x="12" y="80" fill="#475569" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">insulated tails</text>
      </g>

      {/* Block 3: 100A DP Isolator (Highlighted) */}
      <g transform="translate(302, 24)">
        <rect width="142" height="116" rx="8" fill="#0B1626" stroke="#F5C542" strokeWidth="2" />
        <text x="12" y="24" fill="#F5C542" fontSize="10" fontFamily="IBM Plex Mono, monospace">100A DP ISOLATOR</text>
        <text x="12" y="46" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="Manrope, sans-serif">Wylex Rec2 / SPD</text>
        <text x="12" y="66" fill="#CBD5E1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">Lockable off-position</text>
        <text x="12" y="82" fill="#CBD5E1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">for safe consumer</text>
        <text x="12" y="98" fill="#CBD5E1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">unit isolation</text>
      </g>

      {/* Block 4: Consumer Unit */}
      <g transform="translate(464, 34)">
        <rect width="116" height="96" rx="8" fill="#F6F7F9" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="12" y="26" fill="#475569" fontSize="10" fontFamily="IBM Plex Mono, monospace">STAGE 04</text>
        <text x="12" y="46" fill="#0B1626" fontSize="12" fontWeight="700" fontFamily="Manrope, sans-serif">Consumer Unit</text>
        <text x="12" y="64" fill="#475569" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">Safe circuit works</text>
        <text x="12" y="80" fill="#475569" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">&amp; EICR testing</text>
      </g>
    </svg>
  </div>
);

/**
 * Clean architectural diagram illustrating Positive Input Ventilation (PIV) & extraction airflow.
 */
export const VentilationAirflowDiagram: React.FC = () => (
  <div className="bg-[#0B1626] border border-[#1E334D] rounded-2xl p-6 sm:p-8 text-white">
    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
      <div>
        <p className="font-mono text-xs text-[#F5C542]">VENTILATION ENGINEERING</p>
        <h3 className="font-display text-lg font-bold text-white mt-0.5">
          Loft-Mounted PIV &amp; Local Extraction Strategy
        </h3>
      </div>
      <span className="font-mono text-xs text-slate-300">Condensation Mitigation</span>
    </div>

    <svg
      viewBox="0 0 540 220"
      className="w-full h-auto"
      role="img"
      aria-label="Cross-section house diagram showing loft-mounted Positive Input Ventilation unit supplying filtered air to hallway and extractor fans in kitchen and bathroom"
    >
      {/* House Outline */}
      <polygon points="40,95 270,22 500,95" fill="#132438" stroke="#31527A" strokeWidth="2" />
      <rect x="65" y="95" width="410" height="105" fill="#101E30" stroke="#31527A" strokeWidth="2" />
      {/* Ceiling & Internal Wall */}
      <line x1="65" y1="148" x2="475" y2="148" stroke="#243D5C" strokeWidth="1.5" />
      <line x1="270" y1="95" x2="270" y2="200" stroke="#243D5C" strokeWidth="1.5" />

      {/* Loft PIV Unit */}
      <rect x="234" y="48" width="72" height="32" rx="4" fill="#F5C542" />
      <text x="270" y="68" textAnchor="middle" fill="#0B1626" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        PIV UNIT
      </text>

      {/* Diffuser into landing */}
      <line x1="270" y1="80" x2="270" y2="108" stroke="#F5C542" strokeWidth="3" />
      <path d="M 270 112 L 220 132 M 270 112 L 320 132" stroke="#F5C542" strokeWidth="1.8" strokeDasharray="4 3" />

      {/* Bathroom & Kitchen Extractors */}
      <rect x="78" y="112" width="44" height="22" rx="3" fill="#1E334D" stroke="#94A3B8" />
      <text x="100" y="127" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">EXT</text>
      <line x1="78" y1="123" x2="46" y2="123" stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 3" />

      <rect x="418" y="160" width="44" height="22" rx="3" fill="#1E334D" stroke="#94A3B8" />
      <text x="440" y="175" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">EXT</text>
      <line x1="462" y1="171" x2="496" y2="171" stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 3" />

      {/* Labels */}
      <text x="165" y="128" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
        Bathroom Extract
      </text>
      <text x="372" y="128" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
        Filtered Air Circulation
      </text>
      <text x="165" y="180" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
        Living Spaces
      </text>
      <text x="355" y="180" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
        Kitchen Moisture Control
      </text>
    </svg>
  </div>
);
