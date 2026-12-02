import React from 'react';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/forms/ContactForm';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { SocialLinksBar } from '@/components/common/SocialLinksBar';
import { useHomeContent } from '@/hooks/usePublicContent';

export const ContactPage: React.FC = () => {
  const { data: cms, isLoading } = useHomeContent();

  if (isLoading || !cms) {
    return <LoadingSpinner fullPage label="Loading contact details..." />;
  }

  const { contact } = cms;

  return (
    <div>
      <section className="bg-navy py-16 text-white">
        <div className="container-academic">
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Reach the School Office
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold md:text-5xl">Contact Us</h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/85">
            We welcome inquiries from prospective families, community members, and partners.
          </p>
        </div>
      </section>

      <section className="section-padding bg-ivory">
        <div className="container-academic grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="card-academic p-6">
              <h2 className="font-serif text-2xl font-semibold text-navy">Campus Office Details</h2>
              <p className="mt-1 text-xs text-gold-700">
                Campus location and official contact details (managed via Admin CMS).
              </p>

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

              <div className="mt-6 border-t border-navy/10 pt-5">
                <p className="mb-3 font-heading text-xs font-semibold uppercase tracking-wider text-navy">
                  Connect With Us
                </p>
                <SocialLinksBar links={contact.socialLinks} variant="light" />
              </div>
            </div>

            <div className="card-academic overflow-hidden">
              <div className="flex items-center justify-between border-b border-navy/10 px-5 py-3">
                <h3 className="font-serif text-lg font-semibold text-navy">Campus Map</h3>
                <a
                  href={contact.mapDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-heading text-xs font-semibold text-navy hover:text-gold-700"
                >
                  Directions <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <iframe
                title="School Campus Location Map"
                src={contact.mapEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
};
