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

function normalizePath(pathname: string): PageSlug {
  const clean = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (clean === '/social-housing-associations/') return '/social-housing-associations/';
  if (clean === '/periodic-inspecting-and-testing/') return '/periodic-inspecting-and-testing/';
  if (clean === '/about/') return '/about/';
  if (clean === '/contact/') return '/contact/';
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<PageSlug>(() =>
    normalizePath(window.location.pathname)
  );
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [programmeDraft, setProgrammeDraft] = useState<ProgrammeScopeDraft | null>(null);
  const [activePolicy, setActivePolicy] = useState<PolicyDocId | null>(null);

  const cookieConsent = useCookieConsent();

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Synchronise SEO metadata, canonical URL, and JSON-LD structured data per route
  useEffect(() => {
    const meta = PAGE_METADATA[currentPath];
    document.title = meta.title;

    const setMetaTag = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMetaTag('meta[name="description"]', meta.description);
    setMetaTag('meta[property="og:title"]', meta.ogTitle);
    setMetaTag('meta[property="og:description"]', meta.ogDescription);
    setMetaTag('meta[name="twitter:title"]', meta.ogTitle);
    setMetaTag('meta[name="twitter:description"]', meta.ogDescription);

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${currentPath}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // JSON-LD Structured Data matched strictly to visible page content
    const activeFaqs =
      currentPath === '/'
        ? HOMEPAGE_FAQS
        : currentPath === '/social-housing-associations/'
        ? SOCIAL_HOUSING_FAQS
        : currentPath === '/periodic-inspecting-and-testing/'
        ? TESTING_FAQS
        : currentPath === '/contact/'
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
          ...(currentPath !== '/'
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
  }, [currentPath]);

  const handleNavigate = useCallback(
    (path: PageSlug, anchor?: string, servicePreselect?: string) => {
      if (servicePreselect) {
        setPreselectedService(servicePreselect);
        setProgrammeDraft(null);
      }
      const nextUrl = anchor ? `${path}#${anchor}` : path;
      if (window.location.pathname !== path || window.location.hash !== (anchor ? `#${anchor}` : '')) {
        window.history.pushState({}, '', nextUrl);
      }
      setCurrentPath(path);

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
    setCurrentPath('/contact/');
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101827]">
      <Header currentPath={currentPath} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {currentPath === '/' && <HomePage onNavigate={handleNavigate} />}
        {currentPath === '/social-housing-associations/' && (
          <SocialHousingPage
            onNavigate={handleNavigate}
            onStartProgrammeEnquiry={handleStartProgrammeEnquiry}
          />
        )}
        {currentPath === '/periodic-inspecting-and-testing/' && (
          <TestingCompliancePage onNavigate={handleNavigate} />
        )}
        {currentPath === '/about/' && (
          <AboutWorkPage onNavigate={handleNavigate} onOpenPolicy={setActivePolicy} />
        )}
        {currentPath === '/contact/' && (
          <ContactPage
            preselectedService={preselectedService}
            programmeDraft={programmeDraft}
            onOpenPolicy={setActivePolicy}
          />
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
