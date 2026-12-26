import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import { getBranding, isMenuVisible } from '@/lib/content';

export default function NotFound() {
  const branding = getBranding();
  const contactVisible = isMenuVisible('contact');

  return (
    <div className="bg-ivory py-24">
      <div className="container-academic">
        <div className="card-academic mx-auto max-w-xl p-8 text-center sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy/5 text-navy">
            <Compass className="h-7 w-7" aria-hidden="true" />
          </div>
          <span className="badge-gold mt-5 inline-flex">Page Not Found</span>
          <h1 className="mt-3 font-serif text-3xl font-bold text-navy sm:text-4xl">
            404 — Page Unavailable
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
            The page you requested could not be found on the {branding.schoolName} website. Please
            return to the homepage or contact the school office.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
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
}
