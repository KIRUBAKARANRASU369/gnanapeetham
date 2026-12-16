import defaultWebsiteContentJson from '@/data/website-content.json';
import type {
  AcademicProgramsSectionConfig,
  AcademicWing,
  AnnouncementItem,
  CircularItem,
  CmsHomeContent,
  EventItem,
  FacilityItem,
  GalleryAlbum,
  GalleryPhoto,
  GalleryVideo,
  NewsItem,
  PagesContentConfig,
  PublicPageKey,
  SchoolContactInfo,
  SeoMetadata,
  SiteConfig,
  SocialLinks,
  TestimonialItem,
} from '@/types';
import type {
  ImageConfig,
  MenuBaseConfig,
  MenuKey,
  SocialLinksConfig,
  WebsiteContentJson,
} from '@/types/websiteContent';
import type { VisibilityPageKey } from '@/types/visibility';
import { getImageSrc, normalizeImageConfig } from '@/utils/media';

const STORAGE_KEY = 'rkm_website_content_v1';
export const WEBSITE_CONTENT_CHANGED_EVENT = 'rkm:website-content-changed';

export interface NavMenuItem {
  key: MenuKey;
  title: string;
  path: string;
  order: number;
  isVisible: boolean;
  footerGroup?: 'quick' | 'community';
  footerLabel?: string;
}

export const PUBLIC_PAGE_TO_MENU_KEY: Record<PublicPageKey, MenuKey> = {
  home: 'home',
  about: 'aboutus',
  academics: 'academic',
  admissions: 'admission',
  facilities: 'facilities',
  'campus-life': 'campus-life',
  gallery: 'gallery',
  'news-events': 'news-events',
  contact: 'contact',
};

export const MENU_KEY_TO_PUBLIC_PAGE: Record<MenuKey, PublicPageKey> = {
  home: 'home',
  aboutus: 'about',
  academic: 'academics',
  admission: 'admissions',
  facilities: 'facilities',
  'campus-life': 'campus-life',
  gallery: 'gallery',
  'news-events': 'news-events',
  contact: 'contact',
};

export function visibilityKeyToMenuKey(key: VisibilityPageKey): MenuKey | null {
  switch (key) {
    case 'home':
      return 'home';
    case 'about':
      return 'aboutus';
    case 'academics':
      return 'academic';
    case 'admissions':
      return 'admission';
    case 'facilities':
      return 'facilities';
    case 'campus-life':
      return 'campus-life';
    case 'gallery':
      return 'gallery';
    case 'news':
    case 'events':
      return 'news-events';
    case 'contact':
      return 'contact';
    default:
      return null;
  }
}

function mergeImageWithSrc(
  existing: ImageConfig | undefined,
  nextSrc: string | undefined,
  fallbackAlt: string
): ImageConfig | undefined {
  if (!nextSrc || !nextSrc.trim()) return undefined;
  if (existing) {
    return { ...existing, src: nextSrc.trim(), alt: existing.alt || fallbackAlt };
  }
  return normalizeImageConfig(nextSrc, fallbackAlt);
}

function toLegacySocialLinks(cfg?: SocialLinksConfig): SocialLinks {
  if (!cfg) return {};
  return {
    instagram: cfg.instagram?.url ?? '',
    facebook: cfg.facebook?.url ?? '',
    x: cfg.x?.url ?? '',
    linkedin: cfg.linkedin?.url ?? '',
    youtube: cfg.youtube?.url ?? '',
  };
}

export function getDefaultWebsiteContent(): WebsiteContentJson {
  return structuredClone(defaultWebsiteContentJson as unknown as WebsiteContentJson);
}

let cachedContent: WebsiteContentJson | null = null;

function deepMergeDefaults<T>(defaults: T, override: unknown): T {
  if (override === undefined || override === null) return structuredClone(defaults);
  if (Array.isArray(defaults)) {
    return Array.isArray(override) ? (structuredClone(override) as T) : structuredClone(defaults);
  }
  if (typeof defaults === 'object' && defaults !== null) {
    if (typeof override !== 'object' || Array.isArray(override)) {
      return structuredClone(defaults);
    }
    const result = structuredClone(defaults) as Record<string, unknown>;
    for (const [k, v] of Object.entries(override as Record<string, unknown>)) {
      if (k in result) {
        result[k] = deepMergeDefaults(result[k], v);
      } else {
        result[k] = structuredClone(v);
      }
    }
    return result as T;
  }
  return typeof override === typeof defaults ? (override as T) : defaults;
}

function readOverride(): WebsiteContentJson | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<WebsiteContentJson>;
    if (parsed && typeof parsed === 'object' && parsed.menu) {
      return deepMergeDefaults(getDefaultWebsiteContent(), parsed);
    }
    return null;
  } catch {
    return null;
  }
}

export const websiteContentService = {
  getContent(): WebsiteContentJson {
    if (cachedContent) {
      return structuredClone(cachedContent);
    }
    const override = readOverride();
    cachedContent = override ?? getDefaultWebsiteContent();
    return structuredClone(cachedContent);
  },

  saveContent(next: WebsiteContentJson): WebsiteContentJson {
    const cloned = structuredClone(next);
    cachedContent = cloned;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cloned));
    } catch {
      // Ignore storage quota errors
    }
    window.dispatchEvent(new CustomEvent(WEBSITE_CONTENT_CHANGED_EVENT, { detail: cloned }));
    return structuredClone(cloned);
  },

  updateContent(updater: (current: WebsiteContentJson) => WebsiteContentJson): WebsiteContentJson {
    const current = this.getContent();
    const next = updater(current);
    return this.saveContent(next);
  },

  resetToJsonDefault(): WebsiteContentJson {
    const defaults = getDefaultWebsiteContent();
    cachedContent = defaults;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new CustomEvent(WEBSITE_CONTENT_CHANGED_EVENT, { detail: defaults }));
    return structuredClone(defaults);
  },

  exportJson(): string {
    return `${JSON.stringify(this.getContent(), null, 2)}\n`;
  },

  importJson(raw: string): WebsiteContentJson {
    const parsed = JSON.parse(raw) as Partial<WebsiteContentJson>;
    if (!parsed || typeof parsed !== 'object' || !parsed.menu) {
      throw new Error('Invalid website-content.json format: root-level "menu" key is required.');
    }
    return this.saveContent(parsed as WebsiteContentJson);
  },

  getOrderedMenus(content?: WebsiteContentJson): NavMenuItem[] {
    const data = content ?? this.getContent();
    return (Object.entries(data.menu) as [MenuKey, MenuBaseConfig][])
      .map(([key, item]) => ({
        key,
        title: item.title,
        path: item.path,
        order: item.order,
        isVisible: item.isVisible !== false,
        footerGroup: item.footerGroup,
        footerLabel: item.footerLabel,
      }))
      .sort((a, b) => a.order - b.order);
  },

  getVisibleMenus(content?: WebsiteContentJson): NavMenuItem[] {
    return this.getOrderedMenus(content).filter((m) => m.isVisible);
  },

  getFooterLinks(group: 'quick' | 'community', content?: WebsiteContentJson): NavMenuItem[] {
    return this.getVisibleMenus(content).filter((m) => m.footerGroup === group);
  },

  toContactInfo(content?: WebsiteContentJson): SchoolContactInfo {
    const data = content ?? this.getContent();
    const d = data.menu.contact.contactDetails;
    const m = data.menu.contact.campusMap;
    return {
      schoolName: d.schoolName,
      motto: d.motto,
      affiliationLabel: d.affiliationLabel,
      addressLine1: d.addressLine1,
      addressLine2: d.addressLine2,
      cityStatePin: d.cityStatePin,
      phonePrimary: d.phonePrimary,
      phoneAdmissions: d.phoneAdmissions,
      emailGeneral: d.emailGeneral,
      emailAdmissions: d.emailAdmissions,
      officeHours: d.officeHours,
      mapEmbedUrl: m.mapEmbedUrl,
      mapDirectionsUrl: m.mapDirectionsUrl,
      socialLinks: toLegacySocialLinks(data.menu.home.branding.socialLinks),
    };
  },

  toSiteConfig(content?: WebsiteContentJson): SiteConfig {
    const data = content ?? this.getContent();
    const b = data.menu.home.branding;
    const contact = this.toContactInfo(data);
    const seo: SeoMetadata[] = (
      Object.entries(data.menu) as [MenuKey, MenuBaseConfig][]
    ).map(([menuKey, m]) => ({
      pageKey: MENU_KEY_TO_PUBLIC_PAGE[menuKey],
      title: m.seo.title,
      description: m.seo.description,
      keywords: m.seo.keywords,
    }));

    return {
      schoolName: b.schoolName,
      shortTitle: b.shortTitle,
      subtitle: b.subtitle,
      motto: b.motto,
      footerQuote: b.footerQuote,
      copyrightText: b.copyrightText,
      logoUrl: getImageSrc(b.logoUrl),
      academicYear: b.academicYear,
      contact,
      pageBanners: {
        about: {
          eyebrow: data.menu.aboutus.banner.eyebrow,
          title: data.menu.aboutus.banner.title,
          subtitle: data.menu.aboutus.banner.subtitle,
        },
        academics: {
          eyebrow: data.menu.academic.banner.eyebrow,
          title: data.menu.academic.banner.title,
          subtitle: data.menu.academic.banner.subtitle,
        },
        admissions: {
          eyebrow: data.menu.admission.banner.eyebrow,
          title: data.menu.admission.banner.title,
          subtitle: data.menu.admission.banner.subtitle,
        },
        facilities: {
          eyebrow: data.menu.facilities.banner.eyebrow,
          title: data.menu.facilities.banner.title,
          subtitle: data.menu.facilities.banner.subtitle,
        },
        'campus-life': {
          eyebrow: data.menu['campus-life'].banner.eyebrow,
          title: data.menu['campus-life'].banner.title,
          subtitle: data.menu['campus-life'].banner.subtitle,
        },
        gallery: {
          eyebrow: data.menu.gallery.banner.eyebrow,
          title: data.menu.gallery.banner.title,
          subtitle: data.menu.gallery.banner.subtitle,
        },
        'news-events': {
          eyebrow: data.menu['news-events'].banner.eyebrow,
          title: data.menu['news-events'].banner.title,
          subtitle: data.menu['news-events'].banner.subtitle,
        },
        contact: {
          eyebrow: data.menu.contact.banner.eyebrow,
          title: data.menu.contact.banner.title,
          subtitle: data.menu.contact.banner.subtitle,
        },
      },
      seo,
    };
  },

  applySiteConfigPatch(patch: Partial<SiteConfig>): SiteConfig {
    const next = this.updateContent((data) => {
      const b = data.menu.home.branding;
      if (patch.schoolName !== undefined) {
        b.schoolName = patch.schoolName;
        data.menu.contact.contactDetails.schoolName = patch.schoolName;
      }
      if (patch.shortTitle !== undefined) b.shortTitle = patch.shortTitle;
      if (patch.subtitle !== undefined) b.subtitle = patch.subtitle;
      if (patch.motto !== undefined) {
        b.motto = patch.motto;
        data.menu.contact.contactDetails.motto = patch.motto;
      }
      if (patch.footerQuote !== undefined) b.footerQuote = patch.footerQuote;
      if (patch.copyrightText !== undefined) b.copyrightText = patch.copyrightText;
      if (patch.logoUrl !== undefined) {
        b.logoUrl =
          mergeImageWithSrc(b.logoUrl, patch.logoUrl, `${b.schoolName} Emblem`) ?? b.logoUrl;
      }
      if (patch.academicYear !== undefined) b.academicYear = patch.academicYear;

      if (patch.contact) {
        const c = patch.contact;
        const d = data.menu.contact.contactDetails;
        const m = data.menu.contact.campusMap;
        if (c.schoolName !== undefined) d.schoolName = c.schoolName;
        if (c.motto !== undefined) d.motto = c.motto;
        if (c.affiliationLabel !== undefined) {
          d.affiliationLabel = c.affiliationLabel;
          b.affiliationLabel = c.affiliationLabel;
        }
        if (c.addressLine1 !== undefined) d.addressLine1 = c.addressLine1;
        if (c.addressLine2 !== undefined) d.addressLine2 = c.addressLine2;
        if (c.cityStatePin !== undefined) d.cityStatePin = c.cityStatePin;
        if (c.phonePrimary !== undefined) d.phonePrimary = c.phonePrimary;
        if (c.phoneAdmissions !== undefined) d.phoneAdmissions = c.phoneAdmissions;
        if (c.emailGeneral !== undefined) d.emailGeneral = c.emailGeneral;
        if (c.emailAdmissions !== undefined) d.emailAdmissions = c.emailAdmissions;
        if (c.officeHours !== undefined) d.officeHours = c.officeHours;
        if (c.socialLinks !== undefined) {
          if (c.socialLinks.facebook !== undefined) {
            b.socialLinks.facebook.url = c.socialLinks.facebook;
          }
          if (c.socialLinks.instagram !== undefined) {
            b.socialLinks.instagram.url = c.socialLinks.instagram;
          }
          if (c.socialLinks.youtube !== undefined) {
            b.socialLinks.youtube.url = c.socialLinks.youtube;
          }
          if (c.socialLinks.linkedin !== undefined) {
            b.socialLinks.linkedin.url = c.socialLinks.linkedin;
          }
          if (c.socialLinks.x !== undefined) {
            b.socialLinks.x.url = c.socialLinks.x;
          }
        }
        if (c.mapEmbedUrl !== undefined) m.mapEmbedUrl = c.mapEmbedUrl;
        if (c.mapDirectionsUrl !== undefined) m.mapDirectionsUrl = c.mapDirectionsUrl;
      }

      if (patch.pageBanners) {
        for (const [pageKey, bannerPatch] of Object.entries(patch.pageBanners)) {
          const menuKey = PUBLIC_PAGE_TO_MENU_KEY[pageKey as PublicPageKey];
          if (!menuKey || menuKey === 'home' || !bannerPatch) continue;
          data.menu[menuKey].banner = {
            ...data.menu[menuKey].banner,
            ...bannerPatch,
          };
        }
      }

      if (patch.seo) {
        for (const entry of patch.seo) {
          const menuKey = PUBLIC_PAGE_TO_MENU_KEY[entry.pageKey as PublicPageKey];
          if (!menuKey) continue;
          data.menu[menuKey].seo = {
            title: entry.title,
            description: entry.description,
            keywords: entry.keywords,
          };
        }
      }

      return data;
    });

    return this.toSiteConfig(next);
  },

  toCmsHomeContent(content?: WebsiteContentJson): CmsHomeContent {
    const data = content ?? this.getContent();
    const h = data.menu.home;
    const site = this.toSiteConfig(data);

    return {
      hero: {
        badgeText: h.hero.badgeText,
        heading: h.hero.heading,
        subheading: h.hero.subheading,
        primaryCtaLabel: h.hero.primaryCta?.label ?? h.hero.primaryCtaLabel,
        primaryCtaPath: h.hero.primaryCta?.path ?? h.hero.primaryCtaPath,
        secondaryCtaLabel: h.hero.secondaryCta?.label ?? h.hero.secondaryCtaLabel,
        secondaryCtaPath: h.hero.secondaryCta?.path ?? h.hero.secondaryCtaPath,
        imageUrl: getImageSrc(h.hero.imageUrl),
        slides: h.hero.slides.map((s) => getImageSrc(s)).filter(Boolean),
      },
      welcomeTitle: h.about.welcomeTitle,
      welcomeBody: h.about.welcomeBody,
      aboutCardBadge: h.about.summaryCard.aboutCardBadge,
      aboutCardTitle: h.about.summaryCard.aboutCardTitle,
      aboutSummary: h.about.summaryCard.aboutSummary,
      vision: h.visionMission.visionCard.vision,
      mission: h.visionMission.missionCard.mission,
      coreValues: data.menu.aboutus.coreValues.items.map(({ title, description }) => ({
        title,
        description,
      })),
      whyChooseUs: h.whyChooseUs.items.map(({ title, description }) => ({
        title,
        description,
      })),
      principalMessage: {
        name: h.principalMessage.name,
        designation: h.principalMessage.designation,
        quote: h.principalMessage.quote,
        photoUrl: h.principalMessage.photoUrl
          ? getImageSrc(h.principalMessage.photoUrl)
          : undefined,
        messageParagraphs: h.principalMessage.messageParagraphs,
      },
      inspirations: h.inspirations.items.map((item) => ({
        id: item.id,
        name: item.name,
        epithet: item.epithet,
        quote: item.quote,
        description: item.description,
        imageUrl: item.imageUrl ? getImageSrc(item.imageUrl) : undefined,
      })),
      coCurricularHighlights: h.achievementsAndCoCurricular.coCurricular.items.map(
        ({ title, category, description }) => ({ title, category, description })
      ),
      admissionBannerNote: h.admissionsEnquiry.admissionBannerNote,
      contact: site.contact,
      achievementsNote: h.achievementsAndCoCurricular.achievements.achievementsNote,
      achievements: h.achievementsAndCoCurricular.achievements.items.map((a) => ({
        id: a.id,
        title: a.title,
        category: a.category,
        year: a.year,
        description: a.description,
      })),
      testimonials: h.testimonials.items.map((t) => ({
        ...t,
        photoUrl: t.photoUrl ? getImageSrc(t.photoUrl) : undefined,
      })),
      faqs: data.menu.admission.faqs.items.map(({ id, question, answer, category }) => ({
        id,
        question,
        answer,
        category,
      })),
      documents: data.menu.academic.curriculumAndExams.resources.documents.map(
        ({ id, title, category, publishedAt, fileUrl }) => ({
          id,
          title,
          category,
          publishedAt,
          fileUrl,
        })
      ),
      seo: site.seo,
    };
  },

  applyHomeContentPatch(patch: Partial<CmsHomeContent>): CmsHomeContent {
    const next = this.updateContent((data) => {
      const h = data.menu.home;
      if (patch.hero) {
        const existingSlides = h.hero.slides ?? [];
        const nextSlides = (patch.hero.slides ?? [patch.hero.imageUrl])
          .map((src, idx) =>
            mergeImageWithSrc(
              existingSlides[idx] ?? h.hero.imageUrl,
              src,
              `${h.branding.schoolName} Campus view ${idx + 1}`
            )
          )
          .filter((img): img is ImageConfig => Boolean(img));

        h.hero = {
          ...h.hero,
          badgeText: patch.hero.badgeText,
          heading: patch.hero.heading,
          subheading: patch.hero.subheading,
          primaryCtaLabel: patch.hero.primaryCtaLabel,
          primaryCtaPath: patch.hero.primaryCtaPath,
          secondaryCtaLabel: patch.hero.secondaryCtaLabel,
          secondaryCtaPath: patch.hero.secondaryCtaPath,
          imageUrl:
            mergeImageWithSrc(
              h.hero.imageUrl,
              patch.hero.imageUrl,
              `${h.branding.schoolName} Campus view 1`
            ) ?? h.hero.imageUrl,
          slides: nextSlides.length > 0 ? nextSlides : h.hero.slides,
          primaryCta: {
            ...h.hero.primaryCta,
            label: patch.hero.primaryCtaLabel,
            path: patch.hero.primaryCtaPath,
          },
          secondaryCta: {
            ...h.hero.secondaryCta,
            label: patch.hero.secondaryCtaLabel,
            path: patch.hero.secondaryCtaPath,
          },
        };
      }
      if (patch.welcomeTitle !== undefined) h.about.welcomeTitle = patch.welcomeTitle;
      if (patch.welcomeBody !== undefined) h.about.welcomeBody = patch.welcomeBody;
      if (patch.aboutCardBadge !== undefined) {
        h.about.summaryCard.aboutCardBadge = patch.aboutCardBadge;
      }
      if (patch.aboutCardTitle !== undefined) {
        h.about.summaryCard.aboutCardTitle = patch.aboutCardTitle;
      }
      if (patch.aboutSummary !== undefined) {
        h.about.summaryCard.aboutSummary = patch.aboutSummary;
      }
      if (patch.vision !== undefined) h.visionMission.visionCard.vision = patch.vision;
      if (patch.mission !== undefined) h.visionMission.missionCard.mission = patch.mission;
      if (patch.coreValues !== undefined) {
        data.menu.aboutus.coreValues.items = patch.coreValues.map((v) => ({
          isVisible: true,
          ...v,
        }));
      }
      if (patch.whyChooseUs !== undefined) {
        h.whyChooseUs.items = patch.whyChooseUs.map((w) => ({ isVisible: true, ...w }));
      }
      if (patch.principalMessage !== undefined) {
        h.principalMessage = {
          ...h.principalMessage,
          name: patch.principalMessage.name,
          designation: patch.principalMessage.designation,
          quote: patch.principalMessage.quote,
          messageParagraphs: patch.principalMessage.messageParagraphs,
          photoUrl: mergeImageWithSrc(
            h.principalMessage.photoUrl,
            patch.principalMessage.photoUrl,
            patch.principalMessage.name
          ),
        };
      }
      if (patch.inspirations !== undefined) {
        h.inspirations.items = patch.inspirations.map((i) => {
          const existing = h.inspirations.items.find((e) => e.id === i.id);
          return {
            isVisible: existing?.isVisible ?? true,
            id: i.id,
            name: i.name,
            epithet: i.epithet,
            quote: i.quote,
            description: i.description,
            imageUrl: mergeImageWithSrc(existing?.imageUrl, i.imageUrl, i.name),
          };
        });
      }
      if (patch.coCurricularHighlights !== undefined) {
        h.achievementsAndCoCurricular.coCurricular.items = patch.coCurricularHighlights.map((c) => ({
          isVisible: true,
          ...c,
        }));
      }
      if (patch.admissionBannerNote !== undefined) {
        h.admissionsEnquiry.admissionBannerNote = patch.admissionBannerNote;
      }
      if (patch.achievementsNote !== undefined) {
        h.achievementsAndCoCurricular.achievements.achievementsNote = patch.achievementsNote;
      }
      if (patch.achievements !== undefined) {
        h.achievementsAndCoCurricular.achievements.items = patch.achievements.map((a) => ({
          isVisible: true,
          ...a,
        }));
      }
      if (patch.testimonials !== undefined) {
        h.testimonials.items = patch.testimonials.map((t) => {
          const existing = h.testimonials.items.find((e) => e.id === t.id);
          return {
            ...t,
            isVisible: existing?.isVisible ?? true,
            photoUrl: mergeImageWithSrc(existing?.photoUrl, t.photoUrl, t.authorName),
          };
        });
      }
      if (patch.faqs !== undefined) {
        data.menu.admission.faqs.items = patch.faqs.map((f) => ({ isVisible: true, ...f }));
      }
      if (patch.documents !== undefined) {
        data.menu.academic.curriculumAndExams.resources.documents = patch.documents.map((d) => ({
          isVisible: true,
          ...d,
        }));
      }
      return data;
    });

    if (patch.contact !== undefined || patch.seo !== undefined) {
      this.applySiteConfigPatch({
        ...(patch.contact !== undefined ? { contact: patch.contact } : {}),
        ...(patch.seo !== undefined ? { seo: patch.seo } : {}),
      });
    }

    return this.toCmsHomeContent(next);
  },

  toPagesContentConfig(content?: WebsiteContentJson): PagesContentConfig {
    const data = content ?? this.getContent();
    const ab = data.menu.aboutus;
    const ac = data.menu.academic;
    const ad = data.menu.admission;
    const cl = data.menu['campus-life'];

    return {
      aboutPage: {
        profileSectionEyebrow: ab.introduction.profileSectionEyebrow,
        profileSectionTitle: ab.introduction.profileSectionTitle,
        institutionalHistoryTitle: ab.introduction.historyCard.institutionalHistoryTitle,
        institutionalHistoryBody: ab.introduction.historyCard.institutionalHistoryBody,
        philosophyEyebrow: ab.coreValues.philosophyEyebrow,
        philosophyTitle: ab.coreValues.philosophyTitle,
        philosophySubtitle: ab.coreValues.philosophySubtitle,
        governanceTitle: ab.management.governanceTitle,
        governanceDescription: ab.management.governanceDescription,
        governingTrustLabel: ab.management.governingTrustLabel,
        governingTrustName: ab.management.governingTrustName,
      },
      academicsPage: {
        philosophyEyebrow: ac.philosophy.philosophyEyebrow,
        philosophyTitle: ac.philosophy.philosophyTitle,
        philosophyBody: ac.philosophy.philosophyBody,
        confirmationNotice: ac.philosophy.confirmationNotice,
        methodologiesTitle: ac.philosophy.methodologiesCard.methodologiesTitle,
        methodologies: ac.philosophy.methodologiesCard.methodologies,
        wingsEyebrow: ac.wings.wingsEyebrow,
        wingsTitle: ac.wings.wingsTitle,
        examSystemTitle: ac.curriculumAndExams.examSystem.examSystemTitle,
        examSystemBody: ac.curriculumAndExams.examSystem.examSystemBody,
        calendarTitle: ac.curriculumAndExams.calendar.calendarTitle,
        calendarBody: ac.curriculumAndExams.calendar.calendarBody,
        resourcesTitle: ac.curriculumAndExams.resources.resourcesTitle,
        resourcesBody: ac.curriculumAndExams.resources.resourcesBody,
      },
      admissionsPage: {
        procedureEyebrow: ad.admissionProcess.procedureEyebrow,
        procedureTitle: ad.admissionProcess.procedureTitle,
        procedureSubtitle: ad.admissionProcess.procedureSubtitle,
        steps: ad.admissionProcess.steps,
        eligibilityTitle: ad.eligibilityAndDocs.eligibility.eligibilityTitle,
        eligibilityBody: ad.eligibilityAndDocs.eligibility.eligibilityBody,
        requiredDocumentsTitle: ad.eligibilityAndDocs.requiredDocuments.requiredDocumentsTitle,
        requiredDocuments: ad.eligibilityAndDocs.requiredDocuments.requiredDocuments,
        feeInfoTitle: ad.eligibilityAndDocs.feeInfo.feeInfoTitle,
        feeInfoBody: ad.eligibilityAndDocs.feeInfo.feeInfoBody,
      },
      campusLifePage: {
        dailyRhythmEyebrow: cl.dailyRhythm.dailyRhythmEyebrow,
        dailyRhythmTitle: cl.dailyRhythm.dailyRhythmTitle,
        dailyRhythmBody: cl.dailyRhythm.dailyRhythmBody,
        dailyRhythmImages: cl.dailyRhythm.dailyRhythmImages.map((img) => ({
          src: img.src,
          alt: img.alt,
        })),
        pillarsEyebrow: cl.activities.pillarsEyebrow,
        pillarsTitle: cl.activities.pillarsTitle,
        pillars: cl.activities.pillars,
      },
      faqs: ad.faqs.items,
      documents: ac.curriculumAndExams.resources.documents,
    };
  },

  applyPagesContentPatch(patch: Partial<PagesContentConfig>): PagesContentConfig {
    const next = this.updateContent((data) => {
      if (patch.aboutPage) {
        const p = patch.aboutPage;
        data.menu.aboutus.introduction.profileSectionEyebrow = p.profileSectionEyebrow;
        data.menu.aboutus.introduction.profileSectionTitle = p.profileSectionTitle;
        data.menu.aboutus.introduction.historyCard.institutionalHistoryTitle =
          p.institutionalHistoryTitle;
        data.menu.aboutus.introduction.historyCard.institutionalHistoryBody =
          p.institutionalHistoryBody;
        data.menu.aboutus.coreValues.philosophyEyebrow = p.philosophyEyebrow;
        data.menu.aboutus.coreValues.philosophyTitle = p.philosophyTitle;
        data.menu.aboutus.coreValues.philosophySubtitle = p.philosophySubtitle;
        data.menu.aboutus.management.governanceTitle = p.governanceTitle;
        data.menu.aboutus.management.governanceDescription = p.governanceDescription;
        data.menu.aboutus.management.governingTrustLabel = p.governingTrustLabel;
        data.menu.aboutus.management.governingTrustName = p.governingTrustName;
      }
      if (patch.academicsPage) {
        const p = patch.academicsPage;
        data.menu.academic.philosophy.philosophyEyebrow = p.philosophyEyebrow;
        data.menu.academic.philosophy.philosophyTitle = p.philosophyTitle;
        data.menu.academic.philosophy.philosophyBody = p.philosophyBody;
        data.menu.academic.philosophy.confirmationNotice = p.confirmationNotice;
        data.menu.academic.philosophy.methodologiesCard.methodologiesTitle = p.methodologiesTitle;
        data.menu.academic.philosophy.methodologiesCard.methodologies = p.methodologies;
        data.menu.academic.wings.wingsEyebrow = p.wingsEyebrow;
        data.menu.academic.wings.wingsTitle = p.wingsTitle;
        data.menu.academic.curriculumAndExams.examSystem.examSystemTitle = p.examSystemTitle;
        data.menu.academic.curriculumAndExams.examSystem.examSystemBody = p.examSystemBody;
        data.menu.academic.curriculumAndExams.calendar.calendarTitle = p.calendarTitle;
        data.menu.academic.curriculumAndExams.calendar.calendarBody = p.calendarBody;
        data.menu.academic.curriculumAndExams.resources.resourcesTitle = p.resourcesTitle;
        data.menu.academic.curriculumAndExams.resources.resourcesBody = p.resourcesBody;
      }
      if (patch.admissionsPage) {
        const p = patch.admissionsPage;
        data.menu.admission.admissionProcess.procedureEyebrow = p.procedureEyebrow;
        data.menu.admission.admissionProcess.procedureTitle = p.procedureTitle;
        data.menu.admission.admissionProcess.procedureSubtitle = p.procedureSubtitle;
        data.menu.admission.admissionProcess.steps = p.steps.map((s) => ({
          isVisible: true,
          ...s,
        }));
        data.menu.admission.eligibilityAndDocs.eligibility.eligibilityTitle = p.eligibilityTitle;
        data.menu.admission.eligibilityAndDocs.eligibility.eligibilityBody = p.eligibilityBody;
        data.menu.admission.eligibilityAndDocs.requiredDocuments.requiredDocumentsTitle =
          p.requiredDocumentsTitle;
        data.menu.admission.eligibilityAndDocs.requiredDocuments.requiredDocuments =
          p.requiredDocuments;
        data.menu.admission.eligibilityAndDocs.feeInfo.feeInfoTitle = p.feeInfoTitle;
        data.menu.admission.eligibilityAndDocs.feeInfo.feeInfoBody = p.feeInfoBody;
      }
      if (patch.campusLifePage) {
        const p = patch.campusLifePage;
        const existingImgs = data.menu['campus-life'].dailyRhythm.dailyRhythmImages;
        data.menu['campus-life'].dailyRhythm.dailyRhythmEyebrow = p.dailyRhythmEyebrow;
        data.menu['campus-life'].dailyRhythm.dailyRhythmTitle = p.dailyRhythmTitle;
        data.menu['campus-life'].dailyRhythm.dailyRhythmBody = p.dailyRhythmBody;
        data.menu['campus-life'].dailyRhythm.dailyRhythmImages = p.dailyRhythmImages.map(
          (img, idx) => ({
            isVisible: existingImgs[idx]?.isVisible ?? true,
            ...(mergeImageWithSrc(existingImgs[idx], img.src, img.alt) ?? {
              src: img.src,
              alt: img.alt,
              showing: true,
              isBlur: false,
              isImageTag: false,
              imageTagText: '',
              isClickable: false,
              link: '',
              imageTagPosition: 'center' as const,
            }),
            alt: img.alt,
          })
        );
        data.menu['campus-life'].activities.pillarsEyebrow = p.pillarsEyebrow;
        data.menu['campus-life'].activities.pillarsTitle = p.pillarsTitle;
        data.menu['campus-life'].activities.pillars = p.pillars.map((pil) => ({
          isVisible: true,
          ...pil,
        }));
      }
      if (patch.faqs !== undefined) {
        data.menu.admission.faqs.items = patch.faqs.map((f) => ({ isVisible: true, ...f }));
      }
      if (patch.documents !== undefined) {
        data.menu.academic.curriculumAndExams.resources.documents = patch.documents.map((d) => ({
          isVisible: true,
          ...d,
        }));
      }
      return data;
    });

    return this.toPagesContentConfig(next);
  },

  toAcademicProgramsConfig(content?: WebsiteContentJson): AcademicProgramsSectionConfig {
    const p = (content ?? this.getContent()).menu.academic.programs;
    return {
      eyebrow: p.eyebrow,
      title: p.title,
      subtitle: p.subtitle,
      programs: p.items
        .filter((item) => item.isVisible !== false)
        .map((item) => ({
          id: item.id,
          tabLabel: item.tabLabel,
          stageTitle: item.stageTitle,
          ageGroup: item.ageGroup,
          nepStage: item.nepStage,
          description: item.description,
          features: item.features,
          activities: item.activities,
          photos: item.photos.map((photo) => ({
            src: photo.src,
            alt: photo.alt,
            caption: photo.caption,
          })),
        })),
    };
  },

  saveAcademicProgramsConfig(
    nextConfig: AcademicProgramsSectionConfig
  ): AcademicProgramsSectionConfig {
    const next = this.updateContent((data) => {
      const existingItems = data.menu.academic.programs.items;
      data.menu.academic.programs = {
        ...data.menu.academic.programs,
        eyebrow: nextConfig.eyebrow,
        title: nextConfig.title,
        subtitle: nextConfig.subtitle,
        items: nextConfig.programs.map((item) => {
          const prevProg = existingItems.find((p) => p.id === item.id);
          return {
            ...item,
            isVisible: prevProg?.isVisible ?? true,
            photos: item.photos.map((photo, idx) => {
              const prevPhoto = prevProg?.photos?.[idx];
              return {
                isVisible: prevPhoto?.isVisible ?? true,
                ...(mergeImageWithSrc(prevPhoto, photo.src, photo.alt || photo.caption) ?? {
                  src: photo.src,
                  alt: photo.alt,
                  showing: true,
                  isBlur: false,
                  isImageTag: false,
                  imageTagText: '',
                  isClickable: false,
                  link: '',
                  imageTagPosition: 'center' as const,
                }),
                alt: photo.alt,
                caption: photo.caption,
              };
            }),
          };
        }),
      };
      return data;
    });
    return this.toAcademicProgramsConfig(next);
  },

  toAcademicWings(content?: WebsiteContentJson): AcademicWing[] {
    return (content ?? this.getContent()).menu.academic.wings.items.filter(
      (w) => w.isVisible !== false
    );
  },

  saveAcademicWings(wings: AcademicWing[]): AcademicWing[] {
    const next = this.updateContent((data) => {
      data.menu.academic.wings.items = wings.map((w) => ({ isVisible: true, ...w }));
      return data;
    });
    return this.toAcademicWings(next);
  },

  toFacilities(content?: WebsiteContentJson): FacilityItem[] {
    return (content ?? this.getContent()).menu.facilities.facilityItems.map((f) => ({
      ...f,
      imageUrl: f.imageUrl ? getImageSrc(f.imageUrl) : undefined,
    }));
  },

  saveFacilities(facilities: FacilityItem[]): FacilityItem[] {
    const next = this.updateContent((data) => {
      const existing = data.menu.facilities.facilityItems;
      data.menu.facilities.facilityItems = facilities.map((f) => {
        const prev = existing.find((e) => e.id === f.id);
        return {
          ...f,
          isVisible: prev?.isVisible ?? true,
          imageUrl: mergeImageWithSrc(prev?.imageUrl, f.imageUrl, f.title),
        };
      });
      return data;
    });
    return this.toFacilities(next);
  },

  toAnnouncements(content?: WebsiteContentJson): AnnouncementItem[] {
    return (content ?? this.getContent()).menu.home.announcements.items;
  },

  saveAnnouncements(items: AnnouncementItem[]): AnnouncementItem[] {
    const next = this.updateContent((data) => {
      data.menu.home.announcements.items = items.map((i) => ({ isVisible: true, ...i }));
      return data;
    });
    return this.toAnnouncements(next);
  },

  toNews(content?: WebsiteContentJson): NewsItem[] {
    return (content ?? this.getContent()).menu['news-events'].announcements.items.map((n) => ({
      ...n,
      imageUrl: n.imageUrl ? getImageSrc(n.imageUrl) : undefined,
    }));
  },

  saveNews(items: NewsItem[]): NewsItem[] {
    const next = this.updateContent((data) => {
      const existing = data.menu['news-events'].announcements.items;
      data.menu['news-events'].announcements.items = items.map((n) => {
        const prev = existing.find((e) => e.id === n.id);
        return {
          ...n,
          isVisible: prev?.isVisible ?? true,
          imageUrl: mergeImageWithSrc(prev?.imageUrl, n.imageUrl, n.title),
        };
      });
      return data;
    });
    return this.toNews(next);
  },

  toEvents(content?: WebsiteContentJson): EventItem[] {
    return (content ?? this.getContent()).menu['news-events'].events.items.map((e) => ({
      ...e,
      imageUrl: e.imageUrl ? getImageSrc(e.imageUrl) : undefined,
    }));
  },

  saveEvents(items: EventItem[]): EventItem[] {
    const next = this.updateContent((data) => {
      const existing = data.menu['news-events'].events.items;
      data.menu['news-events'].events.items = items.map((ev) => {
        const prev = existing.find((e) => e.id === ev.id);
        return {
          ...ev,
          isVisible: prev?.isVisible ?? true,
          imageUrl: mergeImageWithSrc(prev?.imageUrl, ev.imageUrl, ev.title),
        };
      });
      return data;
    });
    return this.toEvents(next);
  },

  toCirculars(content?: WebsiteContentJson): CircularItem[] {
    return (content ?? this.getContent()).menu['news-events'].circulars.items.filter(
      (c) => c.isVisible !== false
    );
  },

  saveCirculars(items: CircularItem[]): CircularItem[] {
    const next = this.updateContent((data) => {
      data.menu['news-events'].circulars.items = items.map((c) => ({ isVisible: true, ...c }));
      return data;
    });
    return this.toCirculars(next);
  },

  toGallery(content?: WebsiteContentJson): {
    albums: GalleryAlbum[];
    photos: GalleryPhoto[];
    videos: GalleryVideo[];
  } {
    const g = (content ?? this.getContent()).menu.gallery;
    return {
      albums: g.albums.items
        .filter((a) => a.isVisible !== false)
        .map((a) => ({ ...a, coverUrl: getImageSrc(a.coverUrl) })),
      photos: g.photos.items
        .filter((p) => p.isVisible !== false)
        .map((p) => ({ ...p, imageUrl: getImageSrc(p.imageUrl) })),
      videos: g.videos.items
        .filter((v) => v.isVisible !== false)
        .map((v) => ({ ...v, thumbnailUrl: getImageSrc(v.thumbnailUrl) })),
    };
  },

  saveGallery(gallery: {
    albums: GalleryAlbum[];
    photos: GalleryPhoto[];
    videos: GalleryVideo[];
  }): {
    albums: GalleryAlbum[];
    photos: GalleryPhoto[];
    videos: GalleryVideo[];
  } {
    const next = this.updateContent((data) => {
      const prevAlbums = data.menu.gallery.albums.items;
      const prevPhotos = data.menu.gallery.photos.items;
      const prevVideos = data.menu.gallery.videos.items;

      data.menu.gallery.albums.items = gallery.albums.map((a) => {
        const prev = prevAlbums.find((e) => e.id === a.id);
        return {
          ...a,
          isVisible: prev?.isVisible ?? true,
          coverUrl:
            mergeImageWithSrc(prev?.coverUrl, a.coverUrl, a.title) ??
            normalizeImageConfig(a.coverUrl, a.title)!,
        };
      });

      data.menu.gallery.photos.items = gallery.photos.map((p) => {
        const prev = prevPhotos.find((e) => e.id === p.id);
        return {
          ...p,
          isVisible: p.isVisible ?? prev?.isVisible ?? true,
          imageUrl:
            mergeImageWithSrc(prev?.imageUrl, p.imageUrl, p.title) ??
            normalizeImageConfig(p.imageUrl, p.title)!,
        };
      });

      data.menu.gallery.videos.items = gallery.videos.map((v) => {
        const prev = prevVideos.find((e) => e.id === v.id);
        return {
          ...v,
          isVisible: v.isVisible ?? prev?.isVisible ?? true,
          thumbnailUrl:
            mergeImageWithSrc(prev?.thumbnailUrl, v.thumbnailUrl, v.title) ??
            normalizeImageConfig(v.thumbnailUrl, v.title)!,
        };
      });

      return data;
    });
    return this.toGallery(next);
  },

  toTestimonials(content?: WebsiteContentJson): TestimonialItem[] {
    return (content ?? this.getContent()).menu.home.testimonials.items.map((t) => ({
      ...t,
      photoUrl: t.photoUrl ? getImageSrc(t.photoUrl) : undefined,
    }));
  },

  saveTestimonials(items: TestimonialItem[]): TestimonialItem[] {
    const next = this.updateContent((data) => {
      const prevItems = data.menu.home.testimonials.items;
      data.menu.home.testimonials.items = items.map((t) => {
        const prev = prevItems.find((e) => e.id === t.id);
        return {
          ...t,
          isVisible: prev?.isVisible ?? true,
          photoUrl: mergeImageWithSrc(prev?.photoUrl, t.photoUrl, t.authorName),
        };
      });
      return data;
    });
    return this.toTestimonials(next);
  },
};
