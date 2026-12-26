import React from 'react';
import type { Metadata } from 'next';
import { Inter, Montserrat, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { NavigationProgress } from '@/components/layout/NavigationProgress';
import { ScrollToTopButton } from '@/components/common/ScrollToTopButton';
import { SmoothScrollAndSectionAnimations } from '@/components/common/SmoothScrollAndSectionAnimations';
import { getBranding, getWebsiteContent } from '@/lib/content';
import { buildSchoolJsonLd, getSiteBaseUrl } from '@/lib/seo';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

export function generateMetadata(): Metadata {
  const content = getWebsiteContent();
  const branding = getBranding();
  const homeSeo = content.menu.home.seo;

  return {
    metadataBase: getSiteBaseUrl(),
    title: {
      default: homeSeo.title,
      template: `%s`,
    },
    description: homeSeo.description,
    keywords: homeSeo.keywords
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean),
    applicationName: branding.schoolName,
    icons: {
      icon: '/school-logo.png',
      apple: '/school-logo.png',
    },
    openGraph: {
      type: 'website',
      siteName: branding.schoolName,
      title: homeSeo.title,
      description: homeSeo.description,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildSchoolJsonLd();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} ${playfair.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-ivory font-sans text-charcoal antialiased selection:bg-gold-200 selection:text-navy-900">
        <NavigationProgress />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SmoothScrollAndSectionAnimations />
        <Footer />
        <ScrollToTopButton />
      </body>
    </html>
  );
}
