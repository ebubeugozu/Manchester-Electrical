import React, { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { COMPANY_INFO, NAV_ITEMS, PageSlug } from '../data/siteData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  currentPath: PageSlug;
  onNavigate: (path: PageSlug, anchor?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  useEffect(() => {
    if (drawerOpen) {
      closeButtonRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const handleLinkClick = (e: React.MouseEvent, path: PageSlug) => {
    e.preventDefault();
    setDrawerOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#0B1626] focus:text-white focus:font-medium focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DCE2E8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-[#F5C542]"
            aria-label="Manchester Electrical — Home"
          >
            <BrandMark variant="dark" size="md" />
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[15px] font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#0B1626] font-semibold'
                      : 'text-[#475569] hover:text-[#0B1626]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-0.5 bg-[#0B1626] transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Telephone & 1 Primary CTA */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <a
              href={COMPANY_INFO.telephoneHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1626] hover:text-[#132438] whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#475569]" aria-hidden="true" />
              <span>{COMPANY_INFO.telephoneDisplay}</span>
            </a>
            <a
              href="/contact/"
              onClick={(e) => handleLinkClick(e, '/contact/')}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[9px] bg-[#F5C542] hover:bg-[#E5B32E] text-[#0B1626] font-semibold text-sm transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Discuss a Project
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <a
              href={COMPANY_INFO.telephoneHref}
              aria-label={`Call Manchester Electrical on ${COMPANY_INFO.telephoneDisplay}`}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE2E8] text-[#0B1626] hover:bg-[#F6F7F9]"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#0B1626] text-white hover:bg-[#132438] transition-colors"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div
            className="fixed inset-0 bg-[#0B1626]/60 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-navigation-drawer"
            className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#DCE2E8]">
                <BrandMark variant="dark" size="sm" />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE2E8] text-[#0B1626] hover:bg-[#F6F7F9]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = currentPath === item.path;
                  return (
                    <a
                      key={item.path}
                      href={item.path}
                      onClick={(e) => handleLinkClick(e, item.path)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`min-h-[48px] px-4 py-3 rounded-lg text-base font-medium flex items-center justify-between transition-colors ${
                        isActive
                          ? 'bg-[#0B1626] text-white font-semibold'
                          : 'text-[#101827] hover:bg-[#F6F7F9]'
                      }`}
                    >
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#DCE2E8] space-y-3">
              <a
                href={COMPANY_INFO.telephoneHref}
                className="w-full min-h-[48px] px-5 py-3 rounded-[9px] border border-[#DCE2E8] text-[#0B1626] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#F6F7F9] tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {COMPANY_INFO.telephoneDisplay}</span>
              </a>
              <a
                href="/contact/"
                onClick={(e) => handleLinkClick(e, '/contact/')}
                className="w-full min-h-[48px] px-5 py-3 rounded-[9px] bg-[#F5C542] hover:bg-[#E5B32E] text-[#0B1626] font-semibold text-sm flex items-center justify-center transition-colors"
              >
                Discuss a Project
              </a>
              <p className="text-xs text-[#475569] text-center pt-1">
                {COMPANY_INFO.addressLine1}, {COMPANY_INFO.postcode}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
