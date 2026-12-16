import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { UtilityBar } from './UtilityBar';
import { Navigation } from './Navigation';
import { AnnouncementTicker } from './AnnouncementTicker';
import { SchoolEmblem } from '@/components/common/SchoolEmblem';
import { useWebsiteContent } from '@/hooks/usePublicContent';
import { usePageVisibility } from '@/hooks/usePageVisibility';

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const websiteContent = useWebsiteContent();
  const { isMenuVisible } = usePageVisibility();
  const branding = websiteContent.menu.home.branding;
  const mobileCta = branding.mobileAdmissionCta;
  const showMobileCta = mobileCta?.isVisible !== false && isMenuVisible('admission');

  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-white/95 shadow-sm backdrop-blur-md">
      <UtilityBar />
      <div className="container-academic flex h-20 items-center justify-between gap-4">
<<<<<<< HEAD
        {branding.isVisible !== false && (
          <Link
            to="/"
            className="flex shrink-0 items-center gap-3.5 whitespace-nowrap focus-visible:rounded-md"
            onClick={() => setMobileOpen(false)}
          >
            <SchoolEmblem
              className="h-11 w-11 shrink-0 sm:h-12 sm:w-12"
              src={branding.logoUrl}
              alt={branding.logoUrl?.alt || branding.schoolName}
              allowLink={false}
            />
            <div>
              <span className="block font-serif text-base font-bold leading-tight text-navy sm:text-lg">
                {branding.shortTitle}
              </span>
              <span className="block font-heading text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-700">
                {branding.subtitle}
              </span>
            </div>
          </Link>
        )}
=======
        <Link
          to="/"
          className="flex shrink-0 items-center gap-3.5 whitespace-nowrap focus-visible:rounded-md"
          onClick={() => setMobileOpen(false)}
        >
          <SchoolEmblem className="h-11 w-11 shrink-0 sm:h-12 sm:w-12" />
          <div>
            <span className="block font-serif text-base font-bold leading-tight text-navy sm:text-lg">
              Ramakrishna Mission
            </span>
            <span className="block font-heading text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-700">
              Vivekananda Jnanapeetham (CBSE)
            </span>
          </div>
        </Link>
>>>>>>> origin/main

        <Navigation />

        <div className="flex items-center gap-3 xl:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-navy/20 text-navy hover:bg-ivory"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnnouncementTicker />

      {mobileOpen && (
        <div className="border-t border-navy/10 bg-white px-4 py-4 shadow-lg xl:hidden">
          <Navigation mobile onNavigate={() => setMobileOpen(false)} />
<<<<<<< HEAD
          {showMobileCta && (
            <div className="mt-4 flex flex-col gap-2 border-t border-navy/10 pt-4">
              <Link
                to={mobileCta.path}
                onClick={() => setMobileOpen(false)}
                className="btn-gold w-full text-center"
              >
                {mobileCta.label}
              </Link>
            </div>
          )}
=======
          <div className="mt-4 flex flex-col gap-2 border-t border-navy/10 pt-4">
            <Link
              to="/admissions"
              onClick={() => setMobileOpen(false)}
              className="btn-gold w-full text-center"
            >
              Admissions Enquiry
            </Link>
            <Link
              to={isAuthenticated && user && null ? getDashboardEntryPath(user.role) : '/'}
              // onClick={() => setMobileOpen(false)}
              className="btn-outline-navy w-full text-center"
            >
              {isAuthenticated ? 'Go to Dashboard' : 'Portal Login'}
            </Link>
          </div>
>>>>>>> origin/main
        </div>
      )}
    </header>
  );
};
