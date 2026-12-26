import type { Metadata } from 'next';
import { getBranding, getContactDetails, getWebsiteContent } from './content';
import type { MenuKey } from '@/types/websiteContent';
import { getImageSrc, resolveMediaUrl } from '@/utils/media';

export function getSiteBaseUrl(): URL {
  const envUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '');
  if (envUrl) {
    try {
      return new URL(envUrl.startsWith('http') ? envUrl : `https://${envUrl}`);
    } catch {
      // Fallback below
    }
  }
  return new URL('http://localhost:3000');
}

export function buildPageMetadata(menuKey: MenuKey): Metadata {
  const content = getWebsiteContent();
  const menuItem = content.menu[menuKey];
  const branding = getBranding();
  const seo = menuItem.seo;
  const logoPath = resolveMediaUrl(getImageSrc(branding.logoUrl)) || '/school-logo.png';
  const heroPath = resolveMediaUrl(getImageSrc(content.menu.home.hero.imageUrl)) || logoPath;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean),
    alternates: {
      canonical: menuItem.path,
    },
    openGraph: {
      type: 'website',
      title: seo.title,
      description: seo.description,
      siteName: branding.schoolName,
      url: menuItem.path,
      images: heroPath
        ? [
            {
              url: heroPath,
              alt: branding.schoolName,
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: heroPath ? [heroPath] : undefined,
    },
  };
}

export function buildSchoolJsonLd() {
  const branding = getBranding();
  const contact = getContactDetails();
  const campusMap = getWebsiteContent().menu.contact.campusMap;
  const baseUrl = getSiteBaseUrl().toString().replace(/\/$/, '');
  const logoSrc = resolveMediaUrl(getImageSrc(branding.logoUrl));
  const sameAs = Object.values(branding.socialLinks)
    .filter((item) => item?.isVisible !== false && item?.url?.trim())
    .map((item) => item.url.trim());

  return {
    '@context': 'https://schema.org',
    '@type': 'School',
    name: branding.schoolName,
    description: getWebsiteContent().menu.home.seo.description,
    url: baseUrl,
    logo: logoSrc ? `${baseUrl}${logoSrc.startsWith('/') ? logoSrc : `/${logoSrc}`}` : undefined,
    telephone: contact.phonePrimary,
    email: contact.emailGeneral,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${contact.addressLine1} ${contact.addressLine2}`,
      addressLocality: 'Thirumukkudal, Uthiramerur Taluk',
      addressRegion: 'Tamil Nadu',
      postalCode: '631606',
      addressCountry: 'IN',
    },
    hasMap: campusMap.mapDirectionsUrl || undefined,
    sameAs: sameAs.length > 0 ? sameAs : undefined,
  };
}
