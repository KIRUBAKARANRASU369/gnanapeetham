import type {
  AcademicProgramFeature,
  AdmissionStepItem,
  AnnouncementItem,
  ApprovedDocument,
  CampusLifePillarItem,
  CircularItem,
  FacilityItem,
  FaqItem,
  NewsItem,
  TestimonialItem,
} from './index';

export type MenuKey =
  | 'home'
  | 'aboutus'
  | 'academic'
  | 'admission'
  | 'facilities'
  | 'campus-life'
  | 'gallery'
  | 'news-events'
  | 'contact';

export type ImageTagPosition = 'center' | 'top' | 'bottom';

export interface ImageConfig {
  src: string;
  alt: string;
  showing: boolean;
  isBlur: boolean;
  isImageTag: boolean;
  imageTagText: string;
  isClickable: boolean;
  link: string;
  imageTagPosition: ImageTagPosition;
}

export type SocialPlatformKey =
  | 'facebook'
  | 'instagram'
  | 'youtube'
  | 'linkedin'
  | 'whatsapp'
  | 'x';

export interface SocialLinkConfig {
  isVisible: boolean;
  isClickable: boolean;
  url: string;
  label: string;
}

export type SocialLinksConfig = Record<SocialPlatformKey, SocialLinkConfig>;

export interface VisibleCta {
  isVisible: boolean;
  label: string;
  path: string;
}

export interface MenuSeoConfig {
  title: string;
  description: string;
  keywords: string;
}

export interface MenuBannerConfig {
  isVisible: boolean;
  eyebrow: string;
  title: string;
  subtitle: string;
}

export interface MenuBaseConfig {
  isVisible: boolean;
  title: string;
  path: string;
  order: number;
  footerGroup?: 'quick' | 'community';
  footerLabel?: string;
  seo: MenuSeoConfig;
}

export type VisibleItem<T> = T & {
  isVisible?: boolean;
};

export type VisibleAnnouncementItem = VisibleItem<AnnouncementItem>;

export interface WebsiteInspirationFigure {
  id: string;
  isVisible?: boolean;
  name: string;
  epithet: string;
  quote: string;
  description: string;
  imageUrl?: ImageConfig;
}

export interface WebsiteAcademicProgramPhoto extends ImageConfig {
  isVisible?: boolean;
  caption: string;
}

export interface WebsiteAcademicProgramItem {
  id: string;
  isVisible?: boolean;
  tabLabel: string;
  stageTitle: string;
  ageGroup: string;
  nepStage: string;
  description: string;
  features: AcademicProgramFeature[];
  activities: string[];
  photos: WebsiteAcademicProgramPhoto[];
}

export interface WebsiteAcademicWing {
  id: string;
  isVisible?: boolean;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  statusNote: string;
}

export type VisibleApprovedDocument = VisibleItem<ApprovedDocument>;
export type VisibleAdmissionStepItem = VisibleItem<AdmissionStepItem>;
export type VisibleFaqItem = VisibleItem<FaqItem>;
export type VisibleCampusLifePillarItem = VisibleItem<CampusLifePillarItem>;
export type VisibleCircularItem = VisibleItem<CircularItem>;

export interface WebsiteFacilityItem extends Omit<FacilityItem, 'imageUrl'> {
  isVisible?: boolean;
  imageUrl?: ImageConfig;
}

export interface WebsiteGalleryAlbum {
  id: string;
  isVisible?: boolean;
  title: string;
  category: string;
  date: string;
  description: string;
  coverUrl: ImageConfig;
  photoCount: number;
}

export interface WebsiteGalleryPhoto {
  id: string;
  isVisible?: boolean;
  albumId: string;
  title: string;
  category: string;
  imageUrl: ImageConfig;
  caption: string;
  takenAt: string;
  sortOrder?: number;
}

export interface WebsiteGalleryVideo {
  id: string;
  isVisible?: boolean;
  title: string;
  category: string;
  duration: string;
  thumbnailUrl: ImageConfig;
  videoUrl: string;
  description: string;
  publishedAt: string;
  sortOrder?: number;
}

export interface WebsiteNewsItem extends Omit<NewsItem, 'imageUrl'> {
  isVisible?: boolean;
  imageUrl?: ImageConfig;
}

export interface WebsiteEventItem {
  id: string;
  isVisible?: boolean;
  title: string;
  date: string;
  time: string;
  venue: string;
  category: 'Cultural' | 'Academic' | 'Sports' | 'Spiritual' | 'Community';
  summary: string;
  description: string;
  imageUrl?: ImageConfig;
  isPublished: boolean;
}

export interface WebsiteTestimonialItem extends Omit<TestimonialItem, 'photoUrl'> {
  isVisible?: boolean;
  photoUrl?: ImageConfig;
}

export interface HomeMenuConfig extends MenuBaseConfig {
  branding: {
    isVisible: boolean;
    schoolName: string;
    shortTitle: string;
    subtitle: string;
    motto: string;
    logoUrl: ImageConfig;
    academicYear: string;
    affiliationLabel: string;
    footerQuote: string;
    copyrightText: string;
    socialLinks: SocialLinksConfig;
    utilityAdmissionCta: VisibleCta;
    mobileAdmissionCta: VisibleCta;
    footerSections: {
      followUsTitle: string;
      quickLinksTitle: string;
      communityTitle: string;
      officeTitle: string;
    };
  };
  announcements: {
    isVisible: boolean;
    badgeLabel: string;
    mobileBadgeLabel: string;
    items: VisibleAnnouncementItem[];
  };
  hero: {
    isVisible: boolean;
    badgeVisible: boolean;
    badgeText: string;
    heading: string;
    subheading: string;
    primaryCta: VisibleCta;
    secondaryCta: VisibleCta;
    primaryCtaLabel: string;
    primaryCtaPath: string;
    secondaryCtaLabel: string;
    secondaryCtaPath: string;
    imageUrl: ImageConfig;
    slides: ImageConfig[];
  };
  about: {
    isVisible: boolean;
    eyebrow: string;
    welcomeTitle: string;
    welcomeBody: string[];
    primaryCta: VisibleCta;
    secondaryCta: VisibleCta;
    summaryCard: {
      isVisible: boolean;
      aboutCardBadge: string;
      aboutCardTitle: string;
      aboutSummary: string;
    };
  };
  principalMessage: {
    isVisible: boolean;
    eyebrow: string;
    title: string;
    name: string;
    designation: string;
    quote: string;
    photoUrl?: ImageConfig;
    messageParagraphs: string[];
  };
  visionMission: {
    isVisible: boolean;
    eyebrow: string;
    title: string;
    visionCard: {
      isVisible: boolean;
      title: string;
      vision: string;
    };
    missionCard: {
      isVisible: boolean;
      title: string;
      mission: string[];
    };
  };
  inspirations: {
    isVisible: boolean;
    eyebrow: string;
    title: string;
    subtitle: string;
    items: WebsiteInspirationFigure[];
  };
  academicPrograms: {
    isVisible: boolean;
    ctaLabel: string;
    ctaPath: string;
  };
  academicExcellence: {
    isVisible: boolean;
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: VisibleCta;
  };
  whyChooseUs: {
    isVisible: boolean;
    eyebrow: string;
    title: string;
    items: { isVisible?: boolean; title: string; description: string }[];
  };
  facilities: {
    isVisible: boolean;
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: VisibleCta;
    maxItems: number;
  };
  achievementsAndCoCurricular: {
    isVisible: boolean;
    achievements: {
      isVisible: boolean;
      eyebrow: string;
      title: string;
      policyTitle: string;
      achievementsNote: string;
      items: {
        id: string;
        isVisible?: boolean;
        title: string;
        category: string;
        year: string;
        description: string;
      }[];
    };
    coCurricular: {
      isVisible: boolean;
      eyebrow: string;
      title: string;
      subtitle: string;
      cta: VisibleCta;
      items: { isVisible?: boolean; title: string; category: string; description: string }[];
    };
  };
  news: {
    isVisible: boolean;
    eyebrow: string;
    title: string;
    cta: VisibleCta;
    maxItems: number;
  };
  events: {
    isVisible: boolean;
    eyebrow: string;
    title: string;
    cta: VisibleCta;
    maxItems: number;
  };
  gallery: {
    isVisible: boolean;
    photoSection: {
      isVisible: boolean;
      eyebrow: string;
      title: string;
      cta: VisibleCta;
      maxItems: number;
    };
    videoSection: {
      isVisible: boolean;
      eyebrow: string;
      title: string;
      maxItems: number;
    };
  };
  admissionsEnquiry: {
    isVisible: boolean;
    eyebrow: string;
    title: string;
    admissionBannerNote: string;
    highlights: string[];
    cta: VisibleCta;
    form: {
      isVisible: boolean;
    };
  };
  testimonials: {
    isVisible: boolean;
    eyebrow: string;
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDescription: string;
    items: WebsiteTestimonialItem[];
  };
  contact: {
    isVisible: boolean;
    eyebrow: string;
    title: string;
    mapCtaLabel: string;
    mapCtaPath: string;
  };
}

export interface AboutUsMenuConfig extends MenuBaseConfig {
  banner: MenuBannerConfig;
  introduction: {
    isVisible: boolean;
    profileSectionEyebrow: string;
    profileSectionTitle: string;
    historyCard: {
      isVisible: boolean;
      institutionalHistoryTitle: string;
      institutionalHistoryBody: string;
    };
  };
  vision: {
    isVisible: boolean;
    title: string;
  };
  mission: {
    isVisible: boolean;
    title: string;
  };
  coreValues: {
    isVisible: boolean;
    philosophyEyebrow: string;
    philosophyTitle: string;
    philosophySubtitle: string;
    items: { isVisible?: boolean; title: string; description: string }[];
  };
  inspirations: {
    isVisible: boolean;
    eyebrow: string;
    title: string;
  };
  principalMessage: {
    isVisible: boolean;
    badge: string;
    title: string;
  };
  management: {
    isVisible: boolean;
    governanceTitle: string;
    governanceDescription: string;
    governingTrustLabel: string;
    governingTrustName: string;
    officeHoursLabel: string;
  };
}

export interface AcademicMenuConfig extends MenuBaseConfig {
  banner: MenuBannerConfig;
  philosophy: {
    isVisible: boolean;
    philosophyEyebrow: string;
    philosophyTitle: string;
    philosophyBody: string;
    confirmationNoticeVisible: boolean;
    confirmationNoticeLabel: string;
    confirmationNotice: string;
    methodologiesCard: {
      isVisible: boolean;
      methodologiesTitle: string;
      methodologies: string[];
    };
  };
  programs: {
    isVisible: boolean;
    eyebrow: string;
    title: string;
    subtitle: string;
    items: WebsiteAcademicProgramItem[];
  };
  wings: {
    isVisible: boolean;
    wingsEyebrow: string;
    wingsTitle: string;
    items: WebsiteAcademicWing[];
  };
  curriculumAndExams: {
    isVisible: boolean;
    examSystem: {
      isVisible: boolean;
      examSystemTitle: string;
      examSystemBody: string;
    };
    calendar: {
      isVisible: boolean;
      calendarTitle: string;
      calendarBody: string;
    };
    resources: {
      isVisible: boolean;
      resourcesTitle: string;
      resourcesBody: string;
      documents: VisibleApprovedDocument[];
    };
  };
}

export interface AdmissionMenuConfig extends MenuBaseConfig {
  banner: MenuBannerConfig;
  admissionProcess: {
    isVisible: boolean;
    procedureEyebrow: string;
    procedureTitle: string;
    procedureSubtitle: string;
    steps: VisibleAdmissionStepItem[];
  };
  eligibilityAndDocs: {
    isVisible: boolean;
    eligibility: {
      isVisible: boolean;
      eligibilityTitle: string;
      eligibilityBody: string;
    };
    requiredDocuments: {
      isVisible: boolean;
      requiredDocumentsTitle: string;
      requiredDocuments: string[];
    };
    feeInfo: {
      isVisible: boolean;
      feeInfoTitle: string;
      feeInfoBody: string;
    };
  };
  faqs: {
    isVisible: boolean;
    eyebrow: string;
    title: string;
    items: VisibleFaqItem[];
  };
  enquiryForm: AdmissionEnquiryFormConfig;
}

export interface WebsiteFormFieldConfig {
  isVisible?: boolean;
  label: string;
  placeholder?: string;
  errorRequired?: string;
  errorMinLength?: string;
  errorMaxLength?: string;
  errorInvalid?: string;
}

export interface WebsiteFormSelectOption {
  isVisible?: boolean;
  value: string;
  label: string;
}

export interface WebsiteSelectFieldConfig extends WebsiteFormFieldConfig {
  options: WebsiteFormSelectOption[];
}

export interface AdmissionEnquiryFormConfig {
  isVisible: boolean;
  title: string;
  subtitle: string;
  fields: {
    studentName: WebsiteFormFieldConfig;
    dateOfBirth: WebsiteFormFieldConfig;
    applyingForStage: WebsiteSelectFieldConfig;
    parentName: WebsiteFormFieldConfig;
    email: WebsiteFormFieldConfig;
    phone: WebsiteFormFieldConfig;
    previousSchool: WebsiteFormFieldConfig;
    city: WebsiteFormFieldConfig;
    message: WebsiteFormFieldConfig;
  };
  disclaimer: string;
  submitButtonLabel: string;
  submittingLabel: string;
  success: {
    title: string;
    descriptionTemplate: string;
    referenceLabel: string;
    resetButtonLabel: string;
  };
}

export interface ContactFormConfig {
  isVisible: boolean;
  title: string;
  subtitle: string;
  fields: {
    name: WebsiteFormFieldConfig;
    phone: WebsiteFormFieldConfig;
    email: WebsiteFormFieldConfig;
    subject: WebsiteFormFieldConfig;
    message: WebsiteFormFieldConfig;
  };
  submitButtonLabel: string;
  submittingLabel: string;
  success: {
    title: string;
    description: string;
    resetButtonLabel: string;
  };
}

export interface FacilitiesMenuConfig extends MenuBaseConfig {
  banner: MenuBannerConfig;
  facilitiesGrid: {
    isVisible: boolean;
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  facilityItems: WebsiteFacilityItem[];
}

export interface CampusLifeMenuConfig extends MenuBaseConfig {
  banner: MenuBannerConfig;
  dailyRhythm: {
    isVisible: boolean;
    dailyRhythmEyebrow: string;
    dailyRhythmTitle: string;
    dailyRhythmBody: string;
    dailyRhythmImages: (ImageConfig & { isVisible?: boolean })[];
  };
  activities: {
    isVisible: boolean;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillars: VisibleCampusLifePillarItem[];
  };
}

export interface GalleryMenuConfig extends MenuBaseConfig {
  banner: MenuBannerConfig;
  categories: string[];
  albums: {
    isVisible: boolean;
    title: string;
    allCollectionsBadge: string;
    allCollectionsTitle: string;
    allCollectionsDescription: string;
    items: WebsiteGalleryAlbum[];
  };
  photos: {
    isVisible: boolean;
    title: string;
    items: WebsiteGalleryPhoto[];
  };
  videos: {
    isVisible: boolean;
    title: string;
    subtitle: string;
    items: WebsiteGalleryVideo[];
  };
}

export interface NewsEventsMenuConfig extends MenuBaseConfig {
  banner: MenuBannerConfig;
  announcements: {
    isVisible: boolean;
    tabLabel: string;
    items: WebsiteNewsItem[];
  };
  events: {
    isVisible: boolean;
    tabLabel: string;
    items: WebsiteEventItem[];
  };
  circulars: {
    isVisible: boolean;
    tabLabel: string;
    items: VisibleCircularItem[];
  };
}

export interface ContactMenuConfig extends MenuBaseConfig {
  banner: MenuBannerConfig;
  contactDetails: {
    isVisible: boolean;
    cardTitle: string;
    cardSubtitle: string;
    'cardSubtitle-original-dummy'?: string;
    schoolName: string;
    motto: string;
    affiliationLabel: string;
    addressLine1: string;
    addressLine2: string;
    cityStatePin: string;
    phonePrimary: string;
    phoneAdmissions: string;
    emailGeneral: string;
    emailAdmissions: string;
    officeHours: string;
  };
  campusMap: {
    isVisible: boolean;
    title: string;
    directionsLabel: string;
    mapEmbedUrl: string;
    mapDirectionsUrl: string;
  };
  contactForm: ContactFormConfig;
}

export interface WebsiteMenuMap {
  home: HomeMenuConfig;
  aboutus: AboutUsMenuConfig;
  academic: AcademicMenuConfig;
  admission: AdmissionMenuConfig;
  facilities: FacilitiesMenuConfig;
  'campus-life': CampusLifeMenuConfig;
  gallery: GalleryMenuConfig;
  'news-events': NewsEventsMenuConfig;
  contact: ContactMenuConfig;
}

export interface WebsiteContentJson {
  menu: WebsiteMenuMap;
}
