import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { getBranding, getContactDetails } from '@/lib/content';
import { DynamicSocialLinks } from '@/components/common/DynamicSocialLinks';

export const UtilityBar: React.FC = () => {
  const contact = getContactDetails();
  const branding = getBranding();
  const socialLinks = branding.socialLinks;
  const phone = contact.phonePrimary;
  const email = contact.emailGeneral;
  const showSocials = Object.values(socialLinks).some((item) => item?.isVisible !== false);

  return (
    <div data-utility-bar className="bg-[#ffdead] text-black">
      <div className="flex w-full flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`tel:${phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 font-medium text-black transition-colors hover:text-navy"
          >
            <Phone className="h-3.5 w-3.5 text-black" aria-hidden="true" />
            <span>{phone}</span>
          </a>
          <span className="hidden text-black/30 sm:inline" aria-hidden="true">
            |
          </span>
          <a
            href={`mailto:${email}`}
            className="hidden items-center gap-1.5 font-medium text-black transition-colors hover:text-navy sm:inline-flex"
          >
            <Mail className="h-3.5 w-3.5 text-black" aria-hidden="true" />
            <span>{email}</span>
          </a>
        </div>

        {showSocials && (
          <div className="flex items-center text-black">
            <DynamicSocialLinks
              links={socialLinks}
              variant="compact"
              className="hidden md:flex"
            />
          </div>
        )}
      </div>
    </div>
  );
};
