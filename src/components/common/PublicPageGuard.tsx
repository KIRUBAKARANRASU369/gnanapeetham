import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, EyeOff } from 'lucide-react';
import { usePageVisibility } from '@/hooks/usePageVisibility';
import type { VisibilityPageKey } from '@/types/visibility';
import type { MenuKey } from '@/types/websiteContent';

interface PublicPageGuardProps {
  menuKey?: MenuKey;
  pageKey?: VisibilityPageKey;
  anyOfKeys?: VisibilityPageKey[];
  pageTitle?: string;
  children: React.ReactNode;
}

export const PublicPageGuard: React.FC<PublicPageGuardProps> = ({
  menuKey,
  pageKey,
  anyOfKeys,
  pageTitle = 'This Page',
  children,
}) => {
  const { isPageVisible, isMenuVisible } = usePageVisibility();

  const visible = menuKey
    ? isMenuVisible(menuKey)
    : anyOfKeys
      ? anyOfKeys.some((key) => isPageVisible(key))
      : pageKey
        ? isPageVisible(pageKey)
        : true;

  if (visible) {
    return <>{children}</>;
  }

  return (
    <div className="bg-ivory py-20">
      <div className="container-academic">
        <div className="mx-auto max-w-xl card-academic p-8 text-center sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy/10 text-navy">
            <EyeOff className="h-7 w-7" />
          </div>
          <span className="mt-5 inline-block badge-gold">Notice</span>
          <h1 className="mt-3 font-serif text-2xl font-bold text-navy sm:text-3xl">
            Page Currently Unavailable
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
            {pageTitle} is temporarily hidden from public viewing by the school administration. Please check back later or visit another section of our school website.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {isMenuVisible('home') && (
              <Link to="/" className="btn-primary gap-2 px-5 py-2.5 text-sm">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            )}
            {isMenuVisible('contact') && (
              <Link to="/contact" className="btn-outline-navy px-5 py-2.5 text-sm">
                Contact School Office
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
