import React from 'react';
import Link from 'next/link';
import { ArrowLeft, EyeOff } from 'lucide-react';
import { getWebsiteContent, isMenuVisible } from '@/lib/content';
import type { MenuKey } from '@/types/websiteContent';

interface PublicPageGuardProps {
  menuKey: MenuKey;
  pageTitle?: string;
  children: React.ReactNode;
}

export const PublicPageGuard: React.FC<PublicPageGuardProps> = ({
  menuKey,
  pageTitle = 'This Page',
  children,
}) => {
  const content = getWebsiteContent();
  const visible = isMenuVisible(menuKey, content);

  if (visible) {
    return <>{children}</>;
  }

  const homeVisible = isMenuVisible('home', content);
  const contactVisible = isMenuVisible('contact', content);

  return (
    <div className="bg-ivory py-20">
      <div className="container-academic">
        <div className="card-academic mx-auto max-w-xl p-8 text-center sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy/5 text-navy">
            <EyeOff className="h-7 w-7" aria-hidden="true" />
          </div>
          <span className="badge-gold mt-5 inline-flex">Notice</span>
          <h1 className="mt-3 font-serif text-2xl font-bold text-navy sm:text-3xl">
            Page Currently Unavailable
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
            {pageTitle} is temporarily hidden from public viewing by the school administration.
            Please check back later or visit another section of our school website.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {homeVisible && (
              <Link href="/" className="btn-primary">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Home
              </Link>
            )}
            {contactVisible && (
              <Link href="/contact" className="btn-outline-navy">
                Contact School Office
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
