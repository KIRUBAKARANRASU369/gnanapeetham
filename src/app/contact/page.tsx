import React from 'react';
import type { Metadata } from 'next';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { PageBanner } from '@/components/layout/PageBanner';
import { PublicPageGuard } from '@/components/common/PublicPageGuard';
import { DynamicSocialLinks } from '@/components/common/DynamicSocialLinks';
import { ContactForm } from '@/components/forms/ContactForm';
import { getWebsiteContent } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return buildPageMetadata('contact');
}

export default function ContactPage() {
  const websiteContent = getWebsiteContent();
  const contactMenu = websiteContent.menu.contact;
  const banner = contactMenu.banner;
  const contact = contactMenu.contactDetails;
  const socialLinks = websiteContent.menu.home.branding.socialLinks;
  const hasVisibleSocials = Object.values(socialLinks).some((item) => item?.isVisible !== false);
  const campusMap = contactMenu.campusMap;

  const showBanner = banner.isVisible !== false;
  const showOffice = contact.isVisible !== false;
  const showMap = campusMap.isVisible !== false;
  const showForm = contactMenu.contactForm.isVisible !== false;
  const showLeftCol = showOffice || showMap;

  return (
    <PublicPageGuard menuKey="contact" pageTitle={contactMenu.title}>
      <div>
        {showBanner && (
          <PageBanner
            eyebrow={banner.eyebrow}
            title={banner.title}
            subtitle={banner.subtitle}
            breadcrumbCurrent={contactMenu.title}
          />
        )}

        {(showLeftCol || showForm) && (
          <section className="section-padding bg-ivory">
            <div className="container-academic grid gap-10 lg:grid-cols-12">
              {showLeftCol && (
                <div className={`space-y-6 ${showForm ? 'lg:col-span-5' : 'lg:col-span-12'}`}>
                  {showOffice && (
                    <div className="card-academic p-6">
                      <h2 className="font-serif text-2xl font-semibold text-navy">
                        {contact.cardTitle}
                      </h2>
                      {contact.cardSubtitle && (
                        <p className="mt-1 text-xs font-medium text-gold-700">
                          {contact.cardSubtitle}
                        </p>
                      )}

                      <ul className="mt-6 space-y-4 text-sm text-charcoal-500">
                        <li className="flex items-start gap-3">
                          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" aria-hidden="true" />
                          <div>
                            <p className="font-semibold text-navy">Address</p>
                            <p>
                              {contact.addressLine1}
                              <br />
                              {contact.addressLine2}
                              <br />
                              {contact.cityStatePin}
                            </p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" aria-hidden="true" />
                          <div>
                            <p className="font-semibold text-navy">Mobile</p>
                            <p>
                              <a
                                href={`tel:${contact.phonePrimary.replace(/\s+/g, '')}`}
                                className="transition-colors hover:text-navy"
                              >
                                {contact.phonePrimary}
                              </a>
                              {contact.phoneAdmissions ? `, ${contact.phoneAdmissions}` : ''}
                            </p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" aria-hidden="true" />
                          <div>
                            <p className="font-semibold text-navy">Email</p>
                            <p>
                              Office Admin:{' '}
                              <a
                                href={`mailto:${contact.emailGeneral}`}
                                className="transition-colors hover:text-navy hover:underline"
                              >
                                {contact.emailGeneral}
                              </a>
                            </p>
                            <p>
                              Principal:{' '}
                              <a
                                href={`mailto:${contact.emailAdmissions}`}
                                className="transition-colors hover:text-navy hover:underline"
                              >
                                {contact.emailAdmissions}
                              </a>
                            </p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" aria-hidden="true" />
                          <div>
                            <p className="font-semibold text-navy">Office Timings</p>
                            <p>{contact.officeHours}</p>
                          </div>
                        </li>
                      </ul>

                      {hasVisibleSocials && (
                        <div className="mt-6 border-t border-navy/10 pt-5">
                          <p className="mb-3 font-heading text-xs font-semibold uppercase tracking-wider text-navy">
                            Connect With Us
                          </p>
                          <DynamicSocialLinks links={socialLinks} variant="light" />
                        </div>
                      )}
                    </div>
                  )}

                  {showMap && (
                    <div className="card-academic overflow-hidden">
                      <div className="flex items-center justify-between border-b border-navy/10 px-5 py-3">
                        <h3 className="font-serif text-base font-semibold text-navy">
                          {campusMap.title}
                        </h3>
                        <a
                          href={campusMap.mapDirectionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-heading text-xs font-semibold text-navy hover:text-gold-700"
                        >
                          {campusMap.directionsLabel}{' '}
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                      <iframe
                        title="School Campus Location Map"
                        src={campusMap.mapEmbedUrl}
                        className="h-64 w-full border-0"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>
              )}

              {showForm && (
                <div className={showLeftCol ? 'lg:col-span-7' : 'lg:col-span-12'}>
                  <ContactForm formConfig={contactMenu.contactForm} />
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </PublicPageGuard>
  );
}
