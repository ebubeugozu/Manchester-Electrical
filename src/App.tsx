import React, { useCallback, useEffect, useState } from 'react';
import {
  COMPANY_INFO,
  HOMEPAGE_FAQS,
  PAGE_METADATA,
  PageSlug,
  SOCIAL_HOUSING_FAQS,
  TESTING_FAQS,
  CONTACT_FAQS,
} from './data/siteData';
import { CookieConsentManager, PolicyModal, useCookieConsent } from './components/CookieConsent';
import { ProgrammeScopeDraft } from './components/EicrProgrammeOrganiser';
import { Footer, PolicyDocId } from './components/Footer';
import { Header } from './components/Header';
import { AboutWorkPage } from './pages/AboutWorkPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { SocialHousingPage } from './pages/SocialHousingPage';
import { TestingCompliancePage } from './pages/TestingCompliancePage';

type RouteMatch = PageSlug | 'not-found';

function normalizePath(pathname: string): RouteMatch {
  const trimmed = pathname.trim().toLowerCase();
  if (trimmed === '' || trimmed === '/' || trimmed === '/index.html') return '/';
  const clean = trimmed.endsWith('/') ? trimmed : `${trimmed}/`;
  if (clean === '/social-housing-associations/') return '/social-housing-associations/';
  if (clean === '/periodic-inspecting-and-testing/') return '/periodic-inspecting-and-testing/';
  if (clean === '/about/') return '/about/';
  if (clean === '/contact/') return '/contact/';
  return 'not-found';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RouteMatch>(() =>
    normalizePath(window.location.pathname)
  );
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [programmeDraft, setProgrammeDraft] = useState<ProgrammeScopeDraft | null>(null);
  const [activePolicy, setActivePolicy] = useState<PolicyDocId | null>(null);

  const cookieConsent = useCookieConsent();

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = normalizePath(window.location.pathname);
      setCurrentRoute(nextRoute);
      if (window.location.hash) {
        const id = window.location.hash.slice(1);
        requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        });
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll to section anchor on direct URL visit with hash
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }, []);

  // Synchronise SEO metadata, canonical URL, noindex preview lock, and JSON-LD structured data per route
  useEffect(() => {
    const setMetaTag = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    // Always enforce preview noindex protection across all client-side route transitions
    setMetaTag('meta[name="robots"]', 'noindex, nofollow');

    if (currentRoute === 'not-found') {
      document.title = 'Page Not Found | Manchester Electrical';
      setMetaTag(
        'meta[name="description"]',
        'The requested page could not be found on the Manchester Electrical preview website.'
      );
      return;
    }

    const meta = PAGE_METADATA[currentRoute];
    document.title = meta.title;

    setMetaTag('meta[name="description"]', meta.description);
    setMetaTag('meta[property="og:title"]', meta.ogTitle);
    setMetaTag('meta[property="og:description"]', meta.ogDescription);
    setMetaTag('meta[name="twitter:title"]', meta.ogTitle);
    setMetaTag('meta[name="twitter:description"]', meta.ogDescription);

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${currentRoute}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // JSON-LD Structured Data matched strictly to visible page content
    const activeFaqs =
      currentRoute === '/'
        ? HOMEPAGE_FAQS
        : currentRoute === '/social-housing-associations/'
        ? SOCIAL_HOUSING_FAQS
        : currentRoute === '/periodic-inspecting-and-testing/'
        ? TESTING_FAQS
        : currentRoute === '/contact/'
        ? CONTACT_FAQS
        : [];

    const graph: Record<string, unknown>[] = [
      {
        '@type': ['Organization', 'Electrician'],
        '@id': `${origin}/#organization`,
        name: COMPANY_INFO.tradingName,
        legalName: COMPANY_INFO.registeredName,
        url: origin,
        telephone: COMPANY_INFO.telephoneDisplay,
        email: COMPANY_INFO.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${COMPANY_INFO.addressLine1}, ${COMPANY_INFO.addressLine2}`,
          addressLocality: COMPANY_INFO.city,
          postalCode: COMPANY_INFO.postcode,
          addressCountry: 'GB',
        },
        areaServed: 'Greater Manchester',
        sameAs: [COMPANY_INFO.facebookUrl],
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name: COMPANY_INFO.tradingName,
        url: origin,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${origin}/`,
          },
          ...(currentRoute !== '/'
            ? [
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: meta.breadcrumbLabel,
                  item: canonicalUrl,
                },
              ]
            : []),
        ],
      },
    ];

    if (activeFaqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: activeFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    let ldScript = document.getElementById('me-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'me-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [currentRoute]);

  const handleNavigate = useCallback(
    (path: PageSlug, anchor?: string, servicePreselect?: string) => {
      if (servicePreselect) {
        setPreselectedService(servicePreselect);
        setProgrammeDraft(null);
      }
      const nextUrl = anchor ? `${path}#${anchor}` : path;
      if (
        normalizePath(window.location.pathname) !== path ||
        window.location.hash !== (anchor ? `#${anchor}` : '')
      ) {
        window.history.pushState({}, '', nextUrl);
      }
      setCurrentRoute(path);

      requestAnimationFrame(() => {
        if (anchor) {
          const el = document.getElementById(anchor);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
    },
    []
  );

  const handleStartProgrammeEnquiry = useCallback((draft: ProgrammeScopeDraft) => {
    setProgrammeDraft(draft);
    setPreselectedService(undefined);
    window.history.pushState({}, '', '/contact/');
    setCurrentRoute('/contact/');
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  }, []);

  const headerActivePath: PageSlug = currentRoute === 'not-found' ? '/' : currentRoute;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101827]">
      <Header currentPath={headerActivePath} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {currentRoute === '/' && <HomePage onNavigate={handleNavigate} />}
        {currentRoute === '/social-housing-associations/' && (
          <SocialHousingPage
            onNavigate={handleNavigate}
            onStartProgrammeEnquiry={handleStartProgrammeEnquiry}
          />
        )}
        {currentRoute === '/periodic-inspecting-and-testing/' && (
          <TestingCompliancePage onNavigate={handleNavigate} />
        )}
        {currentRoute === '/about/' && (
          <AboutWorkPage onNavigate={handleNavigate} onOpenPolicy={setActivePolicy} />
        )}
        {currentRoute === '/contact/' && (
          <ContactPage
            preselectedService={preselectedService}
            programmeDraft={programmeDraft}
            onOpenPolicy={setActivePolicy}
          />
        )}
        {currentRoute === 'not-found' && (
          <section className="bg-[#F6F7F9] py-20 sm:py-28">
            <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
              <div className="max-w-2xl bg-white border border-[#DCE2E8] rounded-2xl p-8 sm:p-12">
                <p className="font-mono text-xs text-[#475569] mb-3">HTTP 404 · PAGE NOT FOUND</p>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1626] leading-tight">
                  The page you requested could not be found.
                </h1>
                <p className="mt-4 text-base text-[#475569] leading-relaxed">
                  Please use the navigation links above or return to the Manchester Electrical homepage to explore our social housing, testing and electrical contracting services.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => handleNavigate('/')}
                    className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-[9px] bg-[#F5C542] hover:bg-[#E5B32E] text-[#0B1626] font-semibold text-sm transition-colors"
                  >
                    Return to Homepage
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate('/contact/')}
                    className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-[9px] bg-[#0B1626] hover:bg-[#132438] text-white font-semibold text-sm transition-colors"
                  >
                    Contact &amp; Enquiries
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenCookieSettings={() => cookieConsent.setPrefsOpen(true)}
        onOpenPolicy={setActivePolicy}
      />

      <CookieConsentManager
        showBanner={cookieConsent.showBanner}
        prefsOpen={cookieConsent.prefsOpen}
        currentPrefs={cookieConsent.prefs}
        onAcceptAll={cookieConsent.acceptAll}
        onRejectOptional={cookieConsent.rejectOptional}
        onOpenPrefs={() => cookieConsent.setPrefsOpen(true)}
        onClosePrefs={() => cookieConsent.setPrefsOpen(false)}
        onSavePrefs={cookieConsent.savePreferences}
        onOpenPolicy={setActivePolicy}
      />

      <PolicyModal
        policy={activePolicy}
        onClose={() => setActivePolicy(null)}
        onOpenCookieSettings={() => cookieConsent.setPrefsOpen(true)}
      />
    </div>
  );
}
