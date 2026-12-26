import React from 'react';
import { UtilityBar } from './UtilityBar';
import { AnnouncementTicker } from './AnnouncementTicker';
import { HeaderClient } from './HeaderClient';
import {
  getActiveAnnouncements,
  getBranding,
  getVisibleMenus,
  getWebsiteContent,
  isMenuVisible,
} from '@/lib/content';

export const Header: React.FC = () => {
  const content = getWebsiteContent();
  const branding = getBranding();
  const visibleMenus = getVisibleMenus(content);
  const mobileCta = branding.mobileAdmissionCta;
  const showAdmissionCta = isMenuVisible('admission', content);
  const showMobileCta = mobileCta?.isVisible !== false && showAdmissionCta;
  const utilityCta = branding.utilityAdmissionCta;
  const showUtilityCta = utilityCta?.isVisible !== false && showAdmissionCta;
  const admissionHref = utilityCta?.path || '/admissions';
  const admissionLabel = utilityCta?.label || 'Admissions Enquiry';
  const tickerConfig = content.menu.home.announcements;
  const activeAnnouncements = getActiveAnnouncements(new Date(), content);
  const allEligibleItems = tickerConfig.items.filter((item) => item.isVisible !== false);

  return (
    <>
      <UtilityBar />
      <header className="sticky top-0 z-40 border-b border-[#e5c99f] bg-[#ffdead] shadow-sm backdrop-blur-md">
        <HeaderClient
          brandingVisible={branding.isVisible !== false}
          schoolName={branding.schoolName}
          shortTitle={branding.shortTitle}
          subtitle={branding.subtitle}
          logoUrl={branding.logoUrl}
          menuItems={visibleMenus}
          mobileCta={mobileCta}
          showMobileCta={showMobileCta}
          showFloatingAdmission={showAdmissionCta}
          showUtilityCta={showUtilityCta}
          admissionHref={admissionHref}
          admissionLabel={admissionLabel}
        />
      </header>
      <AnnouncementTicker
        items={allEligibleItems.length > 0 ? allEligibleItems : activeAnnouncements}
        badgeLabel={tickerConfig.badgeLabel}
        mobileBadgeLabel={tickerConfig.mobileBadgeLabel}
        isVisible={tickerConfig.isVisible !== false}
      />
    </>
  );
};
