import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SchoolEmblem } from '@/components/common/SchoolEmblem';
import { DynamicSocialLinks } from '@/components/common/DynamicSocialLinks';
import { useWebsiteContent } from '@/hooks/usePublicContent';
import { usePageVisibility } from '@/hooks/usePageVisibility';
import { websiteContentService } from '@/services/websiteContentService';

export const Footer: React.FC = () => {
  const websiteContent = useWebsiteContent();
  const { isMenuVisible } = usePageVisibility();

  const branding = websiteContent.menu.home.branding;
  const contact = websiteContent.menu.contact.contactDetails;
  const socialLinks = branding.socialLinks;
  const hasVisibleSocials = Object.values(socialLinks).some((item) => item?.isVisible !== false);

  const quickLinks = websiteContentService
    .getFooterLinks('quick', websiteContent)
    .filter((item) => isMenuVisible(item.key));

  const communityLinks = websiteContentService
    .getFooterLinks('community', websiteContent)
    .filter((item) => isMenuVisible(item.key));

  return (
    <footer className="border-t-4 border-gold bg-navy-900 text-ivory/85">
      <div className="container-academic py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <SchoolEmblem
                className="h-14 w-14 shrink-0"
                onDark
                src={branding.logoUrl}
                alt={branding.logoUrl?.alt || branding.schoolName}
              />
              <div>
                <h3 className="font-serif text-base font-bold text-white">
<<<<<<< HEAD
                  {branding.shortTitle}
=======
                  Ramakrishna Mission
>>>>>>> origin/main
                </h3>
                <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.12em] text-gold">
                  {branding.subtitle}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-ivory/75">
              {branding.footerQuote}
            </p>
            <p className="text-xs text-gold-200">
              {contact.affiliationLabel}
            </p>
            {hasVisibleSocials && (
              <div className="pt-1">
                <p className="mb-2.5 font-heading text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
                  {branding.footerSections.followUsTitle}
                </p>
                <DynamicSocialLinks links={socialLinks} variant="dark" />
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              {branding.footerSections.quickLinksTitle}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.key}>
                  <Link to={item.path} className="hover:text-gold">
                    {item.footerLabel ?? item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Resources */}
          <div>
            <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              {branding.footerSections.communityTitle}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {communityLinks.map((item) => (
                <li key={item.key}>
                  <Link to={item.path} className="hover:text-gold">
                    {item.footerLabel ?? item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              {branding.footerSections.officeTitle}
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-ivory/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {contact.addressLine1}
                  <br />
                  {contact.addressLine2}
                  <br />
                  {contact.cityStatePin}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {contact.phonePrimary}
                  {contact.phoneAdmissions ? `, ${contact.phoneAdmissions}` : ''}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="break-all text-xs leading-relaxed">
                  Office Admin: {contact.emailGeneral}
                  <br />
                  Principal: {contact.emailAdmissions}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="text-xs leading-relaxed">
                  {contact.officeHours}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-navy-950/30 py-5">
        <div className="container-academic flex flex-col items-center justify-between gap-3 text-xs text-ivory/65 sm:flex-row">
          <p>
<<<<<<< HEAD
            © {new Date().getFullYear()} {branding.copyrightText}
=======
            © {new Date().getFullYear()} Ramakrishna Mission Vivekananda Jnanapeetham (CBSE). All rights reserved.
>>>>>>> origin/main
          </p>
          <p className="font-heading tracking-wide text-gold-200">
            {branding.motto}
          </p>
        </div>
      </div>
    </footer>
  );
};
