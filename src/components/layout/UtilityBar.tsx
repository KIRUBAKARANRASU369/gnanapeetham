import React from 'react';
import { Link } from 'react-router-dom';
<<<<<<< HEAD
import { Mail, Phone } from 'lucide-react';
import { useWebsiteContent } from '@/hooks/usePublicContent';
import { usePageVisibility } from '@/hooks/usePageVisibility';
import { DynamicSocialLinks } from '@/components/common/DynamicSocialLinks';

export const UtilityBar: React.FC = () => {
  const websiteContent = useWebsiteContent();
  const { isMenuVisible } = usePageVisibility();
=======
import { Mail, Phone,  } from 'lucide-react';
// import { useAuth } from '@/contexts/AuthContext';
import { useHomeContent } from '@/hooks/usePublicContent';
import { SocialLinksBar } from '@/components/common/SocialLinksBar';
// import { getDashboardEntryPath } from '@/utils/rbac';

export const UtilityBar: React.FC = () => {
  // const { isAuthenticated, user } = useAuth();
  const { data: cms } = useHomeContent();
>>>>>>> origin/main

  const contact = websiteContent.menu.contact.contactDetails;
  const socialLinks = websiteContent.menu.home.branding.socialLinks;
  const cta = websiteContent.menu.home.branding.utilityAdmissionCta;
  const phone = contact.phonePrimary;
  const email = contact.emailGeneral;
  const showSocials = Object.values(socialLinks).some((item) => item?.isVisible !== false);
  const showCta = cta?.isVisible !== false && isMenuVisible('admission');

  return (
    <div className="border-b border-gold/20 bg-navy-900 text-ivory/90">
      <div className="container-academic flex flex-wrap items-center justify-between gap-2 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={`tel:${phone}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
          >
            <Phone className="h-3.5 w-3.5 text-gold" />
            <span>{phone}</span>
          </a>
          <a
            href={`mailto:${email}`}
            className="hidden items-center gap-1.5 transition-colors hover:text-gold sm:inline-flex"
          >
            <Mail className="h-3.5 w-3.5 text-gold" />
            <span>{email}</span>
          </a>
        </div>

        <div className="flex items-center gap-4 font-heading text-[11px] font-medium uppercase tracking-wider">
<<<<<<< HEAD
          {showSocials && (
            <DynamicSocialLinks
              links={socialLinks}
              variant="compact"
              className="hidden md:flex"
            />
          )}
          {showSocials && showCta && (
            <span className="hidden text-white/25 md:inline" aria-hidden="true">
              |
            </span>
          )}
          {showCta && (
            <Link to={cta.path} className="text-gold-200 transition-colors hover:text-white">
              {cta.label}
=======
          <SocialLinksBar
            links={cms?.contact.socialLinks}
            variant="compact"
            className="hidden md:flex"
          />
          <span className="hidden text-white/25 md:inline" aria-hidden="true">
            |
          </span>
          <Link to="/admissions" className="text-gold-200 transition-colors hover:text-white">
            Admissions Enquiry
          </Link>
          {/* <span className="text-white/25" aria-hidden="true">
            |
          </span>
          {isAuthenticated && user ? (
            <Link
              to={getDashboardEntryPath(user.role)}
              className="inline-flex items-center gap-1.5 text-white transition-colors hover:text-gold"
            >
              <LayoutDashboard className="h-3.5 w-3.5 text-gold" />
              <span>My Portal ({user.fullName.split(' ')[0]})</span>
            </Link>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-white transition-colors hover:text-gold"
            >
              <LogIn className="h-3.5 w-3.5 text-gold" />
              <span>Portal Login</span>
>>>>>>> origin/main
            </Link>
          )} */}
        </div>
      </div>
    </div>
  );
};
