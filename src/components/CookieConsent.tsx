import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { PolicyDocId } from './Footer';

export interface CookiePreferences {
  essential: true;
  analytics: boolean;
  preferences: boolean;
  consentRecordedAt?: string;
}

const STORAGE_KEY = 'me_cookie_consent_v1';

export const useCookieConsent = () => {
  const [prefs, setPrefs] = useState<CookiePreferences | null>(null);
  const [bannerDismissed, setBannerDismissed] = useState(true);
  const [prefsOpen, setPrefsOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CookiePreferences;
        setPrefs(parsed);
        setBannerDismissed(true);
      } else {
        setBannerDismissed(false);
      }
    } catch {
      setBannerDismissed(false);
    }
  }, []);

  const savePreferences = (next: Omit<CookiePreferences, 'essential' | 'consentRecordedAt'>) => {
    const record: CookiePreferences = {
      essential: true,
      analytics: next.analytics,
      preferences: next.preferences,
      consentRecordedAt: new Date().toISOString(),
    };
    setPrefs(record);
    setBannerDismissed(true);
    setPrefsOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Safe no-op in private contexts
    }
  };

  return {
    prefs,
    showBanner: !bannerDismissed,
    prefsOpen,
    setPrefsOpen,
    acceptAll: () => savePreferences({ analytics: true, preferences: true }),
    rejectOptional: () => savePreferences({ analytics: false, preferences: false }),
    savePreferences,
  };
};

interface CookieBannerProps {
  showBanner: boolean;
  prefsOpen: boolean;
  currentPrefs: CookiePreferences | null;
  onAcceptAll: () => void;
  onRejectOptional: () => void;
  onOpenPrefs: () => void;
  onClosePrefs: () => void;
  onSavePrefs: (prefs: { analytics: boolean; preferences: boolean }) => void;
  onOpenPolicy: (doc: PolicyDocId) => void;
}

export const CookieConsentManager: React.FC<CookieBannerProps> = ({
  showBanner,
  prefsOpen,
  currentPrefs,
  onAcceptAll,
  onRejectOptional,
  onOpenPrefs,
  onClosePrefs,
  onSavePrefs,
  onOpenPolicy,
}) => {
  const [analytics, setAnalytics] = useState(currentPrefs?.analytics ?? false);
  const [preferences, setPreferences] = useState(currentPrefs?.preferences ?? false);

  useEffect(() => {
    setAnalytics(currentPrefs?.analytics ?? false);
    setPreferences(currentPrefs?.preferences ?? false);
  }, [currentPrefs, prefsOpen]);

  return (
    <>
      {showBanner && !prefsOpen && (
        <aside
          aria-label="Cookie preferences"
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-lg z-40 bg-[#0B1626] text-white rounded-2xl border border-[#243D5C] shadow-2xl p-5 sm:p-6"
        >
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-base font-bold text-white">
                Your Cookie &amp; Privacy Preferences
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We use strictly necessary storage to keep this site reliable. Optional analytics technologies remain disabled unless you choose to enable them. Review our{' '}
              <button
                type="button"
                onClick={() => onOpenPolicy('cookies')}
                className="text-[#F5C542] underline underline-offset-2 hover:text-white"
              >
                Cookie Policy
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onOpenPolicy('privacy')}
                className="text-[#F5C542] underline underline-offset-2 hover:text-white"
              >
                Privacy Policy
              </button>
              .
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <button
                type="button"
                onClick={onAcceptAll}
                className="min-h-[42px] px-4 py-2 rounded-[8px] bg-[#F5C542] hover:bg-[#E5B32E] text-[#0B1626] font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={onRejectOptional}
                className="min-h-[42px] px-4 py-2 rounded-[8px] bg-[#132438] hover:bg-[#1D344F] border border-white/20 text-white font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap"
              >
                Reject Optional Cookies
              </button>
              <button
                type="button"
                onClick={onOpenPrefs}
                className="min-h-[42px] px-3 py-2 rounded-[8px] text-slate-200 hover:text-white font-medium text-xs sm:text-sm underline underline-offset-4 whitespace-nowrap"
              >
                Manage Preferences
              </button>
            </div>
          </div>
        </aside>
      )}

      {prefsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1626]/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-prefs-title"
        >
          <div className="bg-white text-[#101827] rounded-2xl border border-[#DCE2E8] shadow-2xl max-w-xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DCE2E8]">
              <div>
                <h2 id="cookie-prefs-title" className="font-display text-xl font-bold text-[#0B1626]">
                  Manage Cookie Preferences
                </h2>
                <p className="text-xs text-[#475569] mt-1">
                  UK PECR &amp; UK GDPR preference controls · Non-essential cookies remain off until enabled.
                </p>
              </div>
              <button
                type="button"
                onClick={onClosePrefs}
                aria-label="Close cookie preferences"
                className="w-10 h-10 rounded-lg border border-[#DCE2E8] flex items-center justify-center text-[#475569] hover:text-[#0B1626]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="divide-y divide-[#DCE2E8] my-4">
              <div className="py-4 flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-sm text-[#0B1626]">Strictly Necessary Storage</p>
                  <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                    Essential for page navigation, form security and storing your consent choice. Exempt from prior consent under UK PECR.
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-[#0B1626] shrink-0 pt-0.5">
                  Always Active
                </span>
              </div>

              <div className="py-4 flex items-start justify-between gap-4">
                <div>
                  <label htmlFor="toggle-analytics" className="font-semibold text-sm text-[#0B1626] cursor-pointer">
                    Measurement &amp; Analytics
                  </label>
                  <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                    Helps assess page performance and enquiry pathway usability in aggregate. Disabled by default until consented.
                  </p>
                </div>
                <input
                  id="toggle-analytics"
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 w-5 h-5 accent-[#0B1626] cursor-pointer"
                />
              </div>

              <div className="py-4 flex items-start justify-between gap-4">
                <div>
                  <label htmlFor="toggle-preferences" className="font-semibold text-sm text-[#0B1626] cursor-pointer">
                    Functional Preferences
                  </label>
                  <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                    Remembers non-essential user interface selections across repeat visits.
                  </p>
                </div>
                <input
                  id="toggle-preferences"
                  type="checkbox"
                  checked={preferences}
                  onChange={(e) => setPreferences(e.target.checked)}
                  className="mt-1 w-5 h-5 accent-[#0B1626] cursor-pointer"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#DCE2E8] flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onRejectOptional}
                className="min-h-[44px] px-4 py-2 rounded-[8px] border border-[#DCE2E8] text-sm font-semibold text-[#0B1626] hover:bg-[#F6F7F9]"
              >
                Reject Optional
              </button>
              <button
                type="button"
                onClick={() => onSavePrefs({ analytics, preferences })}
                className="min-h-[44px] px-5 py-2 rounded-[8px] bg-[#0B1626] text-white text-sm font-semibold hover:bg-[#132438]"
              >
                Save Preferences
              </button>
              <button
                type="button"
                onClick={onAcceptAll}
                className="min-h-[44px] px-5 py-2 rounded-[8px] bg-[#F5C542] text-[#0B1626] text-sm font-semibold hover:bg-[#E5B32E]"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

interface PolicyModalProps {
  policy: PolicyDocId | null;
  onClose: () => void;
  onOpenCookieSettings: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({
  policy,
  onClose,
  onOpenCookieSettings,
}) => {
  if (!policy) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1626]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
    >
      <div className="bg-white text-[#101827] rounded-2xl border border-[#DCE2E8] shadow-2xl max-w-2xl w-full p-6 sm:p-8 max-h-[88vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DCE2E8]">
          <div>
            <p className="font-mono text-xs text-[#475569]">GOVERNANCE &amp; COMPLIANCE DRAFT</p>
            <h2 id="policy-modal-title" className="font-display text-2xl font-bold text-[#0B1626] mt-1">
              {policy === 'privacy' && 'Privacy Information Notice (Draft for Client Review)'}
              {policy === 'cookies' && 'Cookie & Storage Technologies Policy'}
              {policy === 'modern-slavery' && 'Modern Slavery & Human Trafficking Statement'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy document"
            className="w-10 h-10 rounded-lg border border-[#DCE2E8] flex items-center justify-center text-[#475569] hover:text-[#0B1626]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm text-[#475569] leading-relaxed">
          {policy === 'privacy' && (
            <>
              <div className="p-4 rounded-xl bg-[#F6F7F9] border border-[#DCE2E8] text-xs text-[#0B1626]">
                Pre-production notice: This framework reflects UK GDPR, Data Protection Act 2018 and Data (Use and Access) Act transparency principles. Final processor listings and retention schedules must be approved by {COMPANY_INFO.registeredName} prior to publication.
              </div>
              <p>
                <strong className="text-[#0B1626]">Data Controller:</strong> {COMPANY_INFO.registeredName} (Company No. {COMPANY_INFO.companyNumber}), {COMPANY_INFO.fullAddress}. Contact: {COMPANY_INFO.email} · {COMPANY_INFO.telephoneDisplay}.
              </p>
              <p>
                <strong className="text-[#0B1626]">Information Collected &amp; Lawful Bases:</strong> When you submit a project enquiry, we process contact details (name, email, telephone, organisation, project postcode and scope notes) strictly to respond to your enquiry and prepare quotations (pre-contractual steps or legitimate business interests). Optional marketing updates are never preselected and rely strictly on explicit, withdrawable consent.
              </p>
              <p>
                <strong className="text-[#0B1626]">Retention &amp; Recipients:</strong> Enquiry records are retained only for periods necessary to manage quotations, statutory electrical certification obligations and client communications. Data is not sold to third parties.
              </p>
              <p>
                <strong className="text-[#0B1626]">Your Rights &amp; Complaints Process:</strong> You hold rights of access, rectification, erasure, restriction, portability and objection, as well as the right to withdraw consent at any time. To raise a data protection complaint directly with us, email {COMPANY_INFO.email} — complaints are acknowledged promptly and reviewed without undue delay in line with ICO Data (Use and Access) Act expectations. You also retain the right to lodge a complaint with the Information Commissioner&apos;s Office (ico.org.uk).
              </p>
            </>
          )}

          {policy === 'cookies' && (
            <>
              <p>
                Under the UK Privacy and Electronic Communications Regulations (PECR) and Data (Use and Access) Act guidance from the ICO, Manchester Electrical treats non-essential storage and analytics technologies as opt-in only.
              </p>
              <p>
                <strong className="text-[#0B1626]">Strictly Necessary Storage:</strong> Records your consent choice locally so your preference is respected across visits.
              </p>
              <p>
                <strong className="text-[#0B1626]">Optional Analytics &amp; Functional Technologies:</strong> Remain inactive unless explicitly enabled via the Cookie Settings panel. You may withdraw or change consent at any time using the permanent Cookie Settings link in the website footer.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCookieSettings();
                  }}
                  className="min-h-[42px] px-4 py-2 rounded-[8px] bg-[#0B1626] text-white text-xs font-semibold hover:bg-[#132438]"
                >
                  Open Cookie Settings
                </button>
              </div>
            </>
          )}

          {policy === 'modern-slavery' && (
            <>
              <p>
                Although {COMPANY_INFO.registeredName} falls below the statutory turnover threshold requiring a mandatory statement under Section 54 of the Modern Slavery Act 2015, the company voluntarily publishes an annual Modern Slavery &amp; Human Trafficking Statement reviewed and signed by the Managing Director.
              </p>
              <p>
                <strong className="text-[#0B1626]">Supply Chain &amp; Integrity Commitments:</strong> We maintain zero tolerance for forced labour, human trafficking or unfair working practices across our electrical contracting workforce and UK supply chain, conducting supplier due diligence, fair procurement checks and staff awareness training.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
