import React from 'react';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/forms/ContactForm';
import { DynamicSocialLinks } from '@/components/common/DynamicSocialLinks';
import { usePageSeo, useWebsiteContent } from '@/hooks/usePublicContent';
import { usePageVisibility } from '@/hooks/usePageVisibility';

export const ContactPage: React.FC = () => {
  usePageSeo('contact');
  const websiteContent = useWebsiteContent();
  const { isSectionVisible } = usePageVisibility();

  const contactMenu = websiteContent.menu.contact;
  const banner = contactMenu.banner;
  const contact = contactMenu.contactDetails;
  const socialLinks = websiteContent.menu.home.branding.socialLinks;
  const hasVisibleSocials = Object.values(socialLinks).some((item) => item?.isVisible !== false);
  const campusMap = contactMenu.campusMap;

  const showBanner = isSectionVisible('contact', 'banner');
  const showOffice = isSectionVisible('contact', 'officeDetails');
  const showMap = isSectionVisible('contact', 'campusMap');
  const showForm = isSectionVisible('contact', 'contactForm');
  const showLeftCol = showOffice || showMap;

  return (
    <div>
      {showBanner && (
        <section className="bg-navy py-16 text-white">
          <div className="container-academic">
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {banner.eyebrow}
            </span>
            <h1 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
              {banner.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-ivory/85">
              {banner.subtitle}
            </p>
          </div>
        </section>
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
                    <p className="mt-1 text-xs text-gold-700">{contact.cardSubtitle}</p>

                    <ul className="mt-6 space-y-4 text-sm text-charcoal-500">
                      <li className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" />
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
                        <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" />
                        <div>
                          <p className="font-semibold text-navy">Mobile</p>
                          <p>
                            {contact.phonePrimary}, {contact.phoneAdmissions}
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" />
                        <div>
                          <p className="font-semibold text-navy">Email</p>
                          <p>Office Admin: {contact.emailGeneral}</p>
                          <p>Principal: {contact.emailAdmissions}</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" />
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
                      <h3 className="font-serif text-lg font-semibold text-navy">
                        {campusMap.title}
                      </h3>
                      <a
                        href={campusMap.mapDirectionsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-heading text-xs font-semibold text-navy hover:text-gold-700"
                      >
                        {campusMap.directionsLabel} <ExternalLink className="h-3.5 w-3.5" />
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
                <ContactForm />
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
