import React from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, NAV_ITEMS, PageSlug } from '../data/siteData';
import { BrandMark } from './BrandMark';

export type PolicyDocId = 'privacy' | 'cookies' | 'modern-slavery';

interface FooterProps {
  onNavigate: (path: PageSlug, anchor?: string) => void;
  onOpenCookieSettings: () => void;
  onOpenPolicy: (policy: PolicyDocId) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenCookieSettings,
  onOpenPolicy,
}) => {
  const handleLink = (e: React.MouseEvent, path: PageSlug, anchor?: string) => {
    e.preventDefault();
    onNavigate(path, anchor);
  };

  return (
    <footer className="bg-[#0B1626] text-slate-300 border-t border-[#1E334D]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Positioning */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-block rounded-md focus-visible:outline-2 focus-visible:outline-[#F5C542]"
            >
              <BrandMark variant="light" size="md" />
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Established in {COMPANY_INFO.tradingSince}, Manchester Electrical delivers NAPIT-certified electrical testing, social housing compliance programmes, commercial installations and specialist isolator works across Greater Manchester.
            </p>
            <div className="text-xs text-slate-400 space-y-1 pt-1">
              <p>{COMPANY_INFO.registeredName}</p>
              <p className="tabular-nums">Company Registration No. {COMPANY_INFO.companyNumber}</p>
            </div>
          </div>

          {/* Column 2: Primary Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-white mb-4">Navigation</h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLink(e, item.path)}
                    className="hover:text-[#F5C542] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Services */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white mb-4">Core Services</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/social-housing-associations/"
                  onClick={(e) => handleLink(e, '/social-housing-associations/')}
                  className="hover:text-[#F5C542] transition-colors"
                >
                  Social Housing Programmes
                </a>
              </li>
              <li>
                <a
                  href="/periodic-inspecting-and-testing/"
                  onClick={(e) => handleLink(e, '/periodic-inspecting-and-testing/')}
                  className="hover:text-[#F5C542] transition-colors"
                >
                  EICR &amp; Periodic Testing
                </a>
              </li>
              <li>
                <a
                  href="/periodic-inspecting-and-testing/#double-pole-isolators"
                  onClick={(e) =>
                    handleLink(e, '/periodic-inspecting-and-testing/', 'double-pole-isolators')
                  }
                  className="hover:text-[#F5C542] transition-colors"
                >
                  100A Double-Pole Isolators
                </a>
              </li>
              <li>
                <a
                  href="/social-housing-associations/#ventilation"
                  onClick={(e) => handleLink(e, '/social-housing-associations/', 'ventilation')}
                  className="hover:text-[#F5C542] transition-colors"
                >
                  Ventilation &amp; PIV Systems
                </a>
              </li>
              <li>
                <a
                  href="/contact/#commercial"
                  onClick={(e) => handleLink(e, '/contact/', 'commercial')}
                  className="hover:text-[#F5C542] transition-colors"
                >
                  Commercial &amp; Domestic Works
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Verified Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white">Contact &amp; Office</h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={COMPANY_INFO.telephoneHref}
                  className="inline-flex items-center gap-2.5 text-white font-semibold hover:text-[#F5C542] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#F5C542] shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.telephoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#F5C542] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#F5C542] shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F5C542] shrink-0 mt-0.5" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {COMPANY_INFO.addressLine1}
                  <br />
                  {COMPANY_INFO.addressLine2}
                  <br />
                  {COMPANY_INFO.city}, {COMPANY_INFO.postcode}
                </address>
              </li>
            </ul>
            <div className="pt-2 flex flex-wrap gap-4 text-xs">
              <a
                href={COMPANY_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-300 hover:text-[#F5C542] underline underline-offset-4"
              >
                <span>Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={COMPANY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-300 hover:text-[#F5C542] underline underline-offset-4"
              >
                <span>Facebook</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Legal & Governance Bottom Strip */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="space-y-1">
            <p>
              &copy; {new Date().getFullYear()} {COMPANY_INFO.registeredName}. All rights reserved.
            </p>
            <p className="text-slate-400">
              Prospective website redesign concept prepared for Manchester Electrical.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-white underline underline-offset-4 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('cookies')}
              className="hover:text-white underline underline-offset-4 transition-colors"
            >
              Cookie Policy
            </button>
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="hover:text-[#F5C542] text-slate-200 font-medium underline underline-offset-4 transition-colors"
            >
              Cookie Settings
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('modern-slavery')}
              className="hover:text-white underline underline-offset-4 transition-colors"
            >
              Modern Slavery Statement
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
