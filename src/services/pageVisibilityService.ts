import {
  getDefaultWebsiteContent,
  visibilityKeyToMenuKey,
  websiteContentService,
} from '@/services/websiteContentService';
import type {
  PageVisibilityConfig,
  VisibilityPageKey,
  VisibilityPageMeta,
} from '@/types/visibility';

const STORAGE_KEY = 'srkm_page_visibility_v1';
export const VISIBILITY_CHANGED_EVENT = 'srkm:visibility-changed';

export const VISIBILITY_PAGE_CATALOG: VisibilityPageMeta[] = [
  {
    key: 'home',
    name: 'Home',
    url: '/',
    description: 'Main landing page with hero banner, overview, academic programs, news, events, and testimonials.',
    sections: [
      { key: 'hero', label: 'Hero Banner', description: 'Top full-width hero slideshow and primary calls to action.' },
      { key: 'welcome', label: 'About Introduction', description: 'Welcome message and About the Institution summary card.' },
      { key: 'principalMessage', label: "Principal's Message", description: 'Leadership message and Principal quote.' },
      { key: 'visionMission', label: 'Vision & Mission', description: 'Institutional vision and mission highlights.' },
      { key: 'inspirations', label: 'Our Inspiration', description: 'Sri Ramakrishna, Holy Mother Sri Sarada Devi, and Swami Vivekananda.' },
      { key: 'academicPrograms', label: 'Academic Highlights (Interactive Tabs)', description: 'Early Years, Primary, and Middle Primary interactive tabs.' },
      { key: 'academicExcellence', label: 'Academic Excellence (Wings)', description: 'Primary, Middle, and Secondary wing overview cards.' },
      { key: 'whyChooseUs', label: 'Why Choose Our School', description: 'Four distinctive strengths of the school.' },
      { key: 'facilities', label: 'Facilities & Infrastructure', description: 'Campus learning spaces preview grid.' },
      { key: 'achievementsAndCoCurricular', label: 'Achievements & Co-Curricular', description: 'Student honours and co-curricular highlights.' },
      { key: 'announcements', label: 'Announcement Ticker', description: 'Public header scrolling announcement ticker.' },
      { key: 'news', label: 'Latest News & Announcements', description: 'Three latest published news items.' },
      { key: 'events', label: 'Upcoming Events', description: 'Events and celebrations preview cards.' },
      { key: 'gallery', label: 'Photo & Video Gallery', description: 'Homepage photo and video gallery showcase.' },
      { key: 'admissionsEnquiry', label: 'Admissions Enquiry Banner & Form', description: 'Admissions callout and online enquiry form.' },
      { key: 'testimonials', label: 'Parent Testimonials', description: 'Verified parent testimonials carousel.' },
      { key: 'contact', label: 'Contact Information', description: 'Campus address, phones, emails, and office hours.' },
    ],
  },
  {
    key: 'about',
    name: 'About Us',
    url: '/about',
    description: 'Institutional profile, history, vision, mission, core values, and governance.',
    sections: [
      { key: 'banner', label: 'Page Header Banner', description: 'Top navy title banner for About Us.' },
      { key: 'introduction', label: 'About Introduction & School History', description: 'Institutional profile and history card.' },
      { key: 'vision', label: 'Vision', description: 'Our Vision card.' },
      { key: 'mission', label: 'Mission', description: 'Our Mission card.' },
      { key: 'coreValues', label: 'Core Values', description: 'Foundational pillars and school values.' },
      { key: 'inspirations', label: 'Our Inspiration', description: 'Spiritual and ethical heritage figures.' },
      { key: 'principalMessage', label: "Principal's Message", description: 'Leadership desk statement.' },
      { key: 'management', label: 'Management & Governance', description: 'School Managing Committee and administrative office.' },
    ],
  },
  {
    key: 'academics',
    name: 'Academics',
    url: '/academics',
    description: 'Curriculum framework, teaching methodologies, academic wings, and assessment.',
    sections: [
      { key: 'banner', label: 'Page Header Banner', description: 'Top navy title banner for Academics.' },
      { key: 'philosophy', label: 'Academic Introduction & Methodologies', description: 'Academic philosophy, confirmation notice, and teaching methodologies.' },
      { key: 'wings', label: 'Primary, Middle & Secondary Wings', description: 'Structured educational stages and highlights.' },
      { key: 'curriculumAndExams', label: 'Curriculum, Exams & Resources', description: 'Examination system, academic calendar, and learning resources.' },
    ],
  },
  {
    key: 'admissions',
    name: 'Admissions',
    url: '/admissions',
    description: 'Step-by-step admission procedure, eligibility, documents, FAQs, and enquiry form.',
    sections: [
      { key: 'banner', label: 'Page Header Banner', description: 'Top navy title banner for Admissions.' },
      { key: 'procedure', label: 'Admission Procedure', description: 'Four-step admission journey cards.' },
      { key: 'eligibilityAndDocs', label: 'Eligibility, Required Documents & Fees', description: 'Eligibility criteria, checklist, and fee overview.' },
      { key: 'faqs', label: 'Frequently Asked Questions', description: 'Expandable parent admissions FAQ list.' },
      { key: 'enquiryForm', label: 'Online Admission Enquiry Form', description: 'Interactive admissions enquiry submission form.' },
    ],
  },
  {
    key: 'facilities',
    name: 'Facilities',
    url: '/facilities',
    description: 'Smart classrooms, laboratories, central library, yoga pavilion, and transport.',
    sections: [
      { key: 'banner', label: 'Page Header Banner', description: 'Top navy title banner for Facilities.' },
      { key: 'facilitiesGrid', label: 'Verified Facilities Grid', description: 'List of published campus facilities and specifications.' },
    ],
  },
  {
    key: 'campus-life',
    name: 'Campus Life',
    url: '/campus-life',
    description: 'Daily campus rhythm, sports, yoga, meditation, cultural arts, and seva.',
    sections: [
      { key: 'banner', label: 'Page Header Banner', description: 'Top navy title banner for Campus Life.' },
      { key: 'dailyRhythm', label: 'Daily Rhythm & Campus Photos', description: 'Morning assembly rhythm and campus images.' },
      { key: 'pillars', label: 'Co-Curricular Pillars', description: 'Sports, Yoga, Culture, Clubs & Seva grid.' },
    ],
  },
  {
    key: 'news',
    name: 'News & Circulars',
    url: '/news-events',
    description: 'Official school news archive and downloadable school circulars.',
    sections: [
      { key: 'banner', label: 'News & Events Header Banner', description: 'Top navy title banner on News & Events page.' },
      { key: 'newsArchive', label: 'News & Announcements Archive', description: 'Searchable news articles and notices tab.' },
      { key: 'circulars', label: 'Official Circulars Tab', description: 'Published circulars list and document links.' },
    ],
  },
  {
    key: 'events',
    name: 'Events',
    url: '/news-events',
    description: 'Upcoming and completed school events and celebrations calendar.',
    sections: [
      { key: 'banner', label: 'Events Header Banner', description: 'Top banner when viewing Events.' },
      { key: 'eventsList', label: 'School Events Calendar', description: 'Upcoming & completed school events tab.' },
    ],
  },
  {
    key: 'gallery',
    name: 'Gallery',
    url: '/gallery',
    description: 'Campus photo albums, lightbox gallery, and video archives.',
    sections: [
      { key: 'banner', label: 'Page Header Banner', description: 'Top navy title banner for Gallery.' },
      { key: 'albums', label: 'Event & Campus Albums', description: 'Filterable photo album cards.' },
      { key: 'photos', label: 'Photo Gallery Grid', description: 'Category-filterable photo gallery.' },
      { key: 'videos', label: 'Video Gallery', description: 'School documentaries and event videos.' },
    ],
  },
  {
    key: 'testimonials',
    name: 'Testimonials',
    url: '/',
    description: 'Parent testimonials section displayed on the public website.',
    sections: [
      { key: 'testimonialsSection', label: 'What Parents Say Carousel', description: 'Verified parent testimonials slider on the homepage.' },
    ],
  },
  {
    key: 'contact',
    name: 'Contact Us',
    url: '/contact',
    description: 'Campus address, office hours, interactive map, and contact enquiry form.',
    sections: [
      { key: 'banner', label: 'Page Header Banner', description: 'Top navy title banner for Contact Us.' },
      { key: 'officeDetails', label: 'Campus Office Details & Socials', description: 'Address, phone, emails, timings, and social links.' },
      { key: 'campusMap', label: 'Campus Location Map', description: 'Embedded Google Map and directions link.' },
      { key: 'contactForm', label: 'Send Us a Message Form', description: 'Public contact enquiry submission form.' },
    ],
  },
];

export function getDefaultVisibilityConfig(): PageVisibilityConfig {
  const { menu } = getDefaultWebsiteContent();
  return {
    pages: {
      home: menu.home.isVisible !== false,
      about: menu.aboutus.isVisible !== false,
      academics: menu.academic.isVisible !== false,
      admissions: menu.admission.isVisible !== false,
      facilities: menu.facilities.isVisible !== false,
      'campus-life': menu['campus-life'].isVisible !== false,
      news: menu['news-events'].isVisible !== false,
      events: menu['news-events'].isVisible !== false,
      gallery: menu.gallery.isVisible !== false,
      testimonials: menu.home.testimonials.isVisible !== false,
      contact: menu.contact.isVisible !== false,
    },
    sections: {
      home: {
        hero: menu.home.hero.isVisible !== false,
        welcome: menu.home.about.isVisible !== false,
        principalMessage: menu.home.principalMessage.isVisible !== false,
        visionMission: menu.home.visionMission.isVisible !== false,
        inspirations: menu.home.inspirations.isVisible !== false,
        academicPrograms: menu.home.academicPrograms.isVisible !== false,
        academicExcellence: menu.home.academicExcellence.isVisible !== false,
        whyChooseUs: menu.home.whyChooseUs.isVisible !== false,
        facilities: menu.home.facilities.isVisible !== false,
        achievementsAndCoCurricular:
          menu.home.achievementsAndCoCurricular.isVisible !== false,
        announcements: menu.home.announcements.isVisible !== false,
        news: menu.home.news.isVisible !== false,
        events: menu.home.events.isVisible !== false,
        gallery: menu.home.gallery.isVisible !== false,
        admissionsEnquiry: menu.home.admissionsEnquiry.isVisible !== false,
        testimonials: menu.home.testimonials.isVisible !== false,
        contact: menu.home.contact.isVisible !== false,
      },
      about: {
        banner: menu.aboutus.banner.isVisible !== false,
        introduction: menu.aboutus.introduction.isVisible !== false,
        vision: menu.aboutus.vision.isVisible !== false,
        mission: menu.aboutus.mission.isVisible !== false,
        coreValues: menu.aboutus.coreValues.isVisible !== false,
        inspirations: menu.aboutus.inspirations.isVisible !== false,
        principalMessage: menu.aboutus.principalMessage.isVisible !== false,
        management: menu.aboutus.management.isVisible !== false,
      },
      academics: {
        banner: menu.academic.banner.isVisible !== false,
        philosophy: menu.academic.philosophy.isVisible !== false,
        wings: menu.academic.wings.isVisible !== false,
        curriculumAndExams: menu.academic.curriculumAndExams.isVisible !== false,
      },
      admissions: {
        banner: menu.admission.banner.isVisible !== false,
        procedure: menu.admission.admissionProcess.isVisible !== false,
        eligibilityAndDocs: menu.admission.eligibilityAndDocs.isVisible !== false,
        faqs: menu.admission.faqs.isVisible !== false,
        enquiryForm: menu.admission.enquiryForm.isVisible !== false,
      },
      facilities: {
        banner: menu.facilities.banner.isVisible !== false,
        facilitiesGrid: menu.facilities.facilitiesGrid.isVisible !== false,
      },
      'campus-life': {
        banner: menu['campus-life'].banner.isVisible !== false,
        dailyRhythm: menu['campus-life'].dailyRhythm.isVisible !== false,
        pillars: menu['campus-life'].activities.isVisible !== false,
      },
      news: {
        banner: menu['news-events'].banner.isVisible !== false,
        newsArchive: menu['news-events'].announcements.isVisible !== false,
        circulars: menu['news-events'].circulars.isVisible !== false,
      },
      events: {
        banner: menu['news-events'].banner.isVisible !== false,
        eventsList: menu['news-events'].events.isVisible !== false,
      },
      gallery: {
        banner: menu.gallery.banner.isVisible !== false,
        albums: menu.gallery.albums.isVisible !== false,
        photos: menu.gallery.photos.isVisible !== false,
        videos: menu.gallery.videos.isVisible !== false,
      },
      testimonials: {
        testimonialsSection: menu.home.testimonials.isVisible !== false,
      },
      contact: {
        banner: menu.contact.banner.isVisible !== false,
        officeDetails: menu.contact.contactDetails.isVisible !== false,
        campusMap: menu.contact.campusMap.isVisible !== false,
        contactForm: menu.contact.contactForm.isVisible !== false,
      },
    },
    lastModified: {},
    adminAllowedPages: [
      'home',
      'about',
      'academics',
      'admissions',
      'facilities',
      'campus-life',
      'news',
      'events',
      'gallery',
      'testimonials',
      'contact',
    ],
    updatedAt: '2026-12-15T00:00:00.000Z',
    updatedBy: 'System Default',
  };
}

function mergeWithDefaults(parsed: Partial<PageVisibilityConfig>): PageVisibilityConfig {
  const defaults = getDefaultVisibilityConfig();
  const mergedSections: Record<string, Record<string, boolean>> = { ...defaults.sections };
  if (parsed.sections) {
    for (const [pageKey, secMap] of Object.entries(parsed.sections)) {
      mergedSections[pageKey] = {
        ...(defaults.sections[pageKey] ?? {}),
        ...(secMap ?? {}),
      };
    }
  }
  return {
    pages: { ...defaults.pages, ...(parsed.pages ?? {}) },
    sections: mergedSections,
    lastModified: { ...(parsed.lastModified ?? {}) },
    adminAllowedPages:
      Array.isArray(parsed.adminAllowedPages) && parsed.adminAllowedPages.length > 0
        ? parsed.adminAllowedPages
        : defaults.adminAllowedPages,
    updatedAt: parsed.updatedAt || defaults.updatedAt,
    updatedBy: parsed.updatedBy || defaults.updatedBy,
  };
}

function syncVisibilityToWebsiteContent(config: PageVisibilityConfig): void {
  websiteContentService.updateContent((data) => {
    const pages = config.pages;
    if (pages.home !== undefined) data.menu.home.isVisible = pages.home;
    if (pages.about !== undefined) data.menu.aboutus.isVisible = pages.about;
    if (pages.academics !== undefined) data.menu.academic.isVisible = pages.academics;
    if (pages.admissions !== undefined) data.menu.admission.isVisible = pages.admissions;
    if (pages.facilities !== undefined) data.menu.facilities.isVisible = pages.facilities;
    if (pages['campus-life'] !== undefined) data.menu['campus-life'].isVisible = pages['campus-life'];
    if (pages.gallery !== undefined) data.menu.gallery.isVisible = pages.gallery;
    if (pages.contact !== undefined) data.menu.contact.isVisible = pages.contact;
    if (pages.news !== undefined || pages.events !== undefined) {
      data.menu['news-events'].isVisible = pages.news !== false || pages.events !== false;
    }

    const s = config.sections;
    if (s.home) {
      if (s.home.hero !== undefined) data.menu.home.hero.isVisible = s.home.hero;
      if (s.home.welcome !== undefined) data.menu.home.about.isVisible = s.home.welcome;
      if (s.home.principalMessage !== undefined)
        data.menu.home.principalMessage.isVisible = s.home.principalMessage;
      if (s.home.visionMission !== undefined)
        data.menu.home.visionMission.isVisible = s.home.visionMission;
      if (s.home.inspirations !== undefined)
        data.menu.home.inspirations.isVisible = s.home.inspirations;
      if (s.home.academicPrograms !== undefined)
        data.menu.home.academicPrograms.isVisible = s.home.academicPrograms;
      if (s.home.academicExcellence !== undefined)
        data.menu.home.academicExcellence.isVisible = s.home.academicExcellence;
      if (s.home.whyChooseUs !== undefined)
        data.menu.home.whyChooseUs.isVisible = s.home.whyChooseUs;
      if (s.home.facilities !== undefined) data.menu.home.facilities.isVisible = s.home.facilities;
      if (s.home.achievementsAndCoCurricular !== undefined)
        data.menu.home.achievementsAndCoCurricular.isVisible =
          s.home.achievementsAndCoCurricular;
      if (s.home.announcements !== undefined)
        data.menu.home.announcements.isVisible = s.home.announcements;
      if (s.home.news !== undefined) data.menu.home.news.isVisible = s.home.news;
      if (s.home.events !== undefined) data.menu.home.events.isVisible = s.home.events;
      if (s.home.gallery !== undefined) data.menu.home.gallery.isVisible = s.home.gallery;
      if (s.home.admissionsEnquiry !== undefined)
        data.menu.home.admissionsEnquiry.isVisible = s.home.admissionsEnquiry;
      if (s.home.testimonials !== undefined)
        data.menu.home.testimonials.isVisible = s.home.testimonials;
      if (s.home.contact !== undefined) data.menu.home.contact.isVisible = s.home.contact;
    }
    if (pages.testimonials === false) {
      data.menu.home.testimonials.isVisible = false;
    } else if (s.testimonials?.testimonialsSection !== undefined) {
      data.menu.home.testimonials.isVisible = s.testimonials.testimonialsSection;
    }
    if (s.about) {
      if (s.about.banner !== undefined) data.menu.aboutus.banner.isVisible = s.about.banner;
      if (s.about.introduction !== undefined)
        data.menu.aboutus.introduction.isVisible = s.about.introduction;
      if (s.about.vision !== undefined) data.menu.aboutus.vision.isVisible = s.about.vision;
      if (s.about.mission !== undefined) data.menu.aboutus.mission.isVisible = s.about.mission;
      if (s.about.coreValues !== undefined)
        data.menu.aboutus.coreValues.isVisible = s.about.coreValues;
      if (s.about.inspirations !== undefined)
        data.menu.aboutus.inspirations.isVisible = s.about.inspirations;
      if (s.about.principalMessage !== undefined)
        data.menu.aboutus.principalMessage.isVisible = s.about.principalMessage;
      if (s.about.management !== undefined)
        data.menu.aboutus.management.isVisible = s.about.management;
    }
    if (s.academics) {
      if (s.academics.banner !== undefined) data.menu.academic.banner.isVisible = s.academics.banner;
      if (s.academics.philosophy !== undefined)
        data.menu.academic.philosophy.isVisible = s.academics.philosophy;
      if (s.academics.wings !== undefined) data.menu.academic.wings.isVisible = s.academics.wings;
      if (s.academics.curriculumAndExams !== undefined)
        data.menu.academic.curriculumAndExams.isVisible = s.academics.curriculumAndExams;
    }
    if (s.admissions) {
      if (s.admissions.banner !== undefined)
        data.menu.admission.banner.isVisible = s.admissions.banner;
      if (s.admissions.procedure !== undefined)
        data.menu.admission.admissionProcess.isVisible = s.admissions.procedure;
      if (s.admissions.eligibilityAndDocs !== undefined)
        data.menu.admission.eligibilityAndDocs.isVisible = s.admissions.eligibilityAndDocs;
      if (s.admissions.faqs !== undefined) data.menu.admission.faqs.isVisible = s.admissions.faqs;
      if (s.admissions.enquiryForm !== undefined)
        data.menu.admission.enquiryForm.isVisible = s.admissions.enquiryForm;
    }
    if (s.facilities) {
      if (s.facilities.banner !== undefined)
        data.menu.facilities.banner.isVisible = s.facilities.banner;
      if (s.facilities.facilitiesGrid !== undefined)
        data.menu.facilities.facilitiesGrid.isVisible = s.facilities.facilitiesGrid;
    }
    if (s['campus-life']) {
      if (s['campus-life'].banner !== undefined)
        data.menu['campus-life'].banner.isVisible = s['campus-life'].banner;
      if (s['campus-life'].dailyRhythm !== undefined)
        data.menu['campus-life'].dailyRhythm.isVisible = s['campus-life'].dailyRhythm;
      if (s['campus-life'].pillars !== undefined)
        data.menu['campus-life'].activities.isVisible = s['campus-life'].pillars;
    }
    if (s.news) {
      if (s.news.banner !== undefined) data.menu['news-events'].banner.isVisible = s.news.banner;
      if (s.news.newsArchive !== undefined)
        data.menu['news-events'].announcements.isVisible = s.news.newsArchive;
      if (s.news.circulars !== undefined)
        data.menu['news-events'].circulars.isVisible = s.news.circulars;
    }
    if (s.events) {
      if (s.events.eventsList !== undefined)
        data.menu['news-events'].events.isVisible = s.events.eventsList;
    }
    if (s.gallery) {
      if (s.gallery.banner !== undefined) data.menu.gallery.banner.isVisible = s.gallery.banner;
      if (s.gallery.albums !== undefined) data.menu.gallery.albums.isVisible = s.gallery.albums;
      if (s.gallery.photos !== undefined) data.menu.gallery.photos.isVisible = s.gallery.photos;
      if (s.gallery.videos !== undefined) data.menu.gallery.videos.isVisible = s.gallery.videos;
    }
    if (s.contact) {
      if (s.contact.banner !== undefined) data.menu.contact.banner.isVisible = s.contact.banner;
      if (s.contact.officeDetails !== undefined)
        data.menu.contact.contactDetails.isVisible = s.contact.officeDetails;
      if (s.contact.campusMap !== undefined)
        data.menu.contact.campusMap.isVisible = s.contact.campusMap;
      if (s.contact.contactForm !== undefined)
        data.menu.contact.contactForm.isVisible = s.contact.contactForm;
    }

    return data;
  });
}

export const pageVisibilityService = {
  getConfig(): PageVisibilityConfig {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return mergeWithDefaults(JSON.parse(raw) as Partial<PageVisibilityConfig>);
      }
    } catch {
      // Fallback to defaults if corrupted
    }
    return getDefaultVisibilityConfig();
  },

  saveConfig(config: PageVisibilityConfig, actorName = 'Administrator'): PageVisibilityConfig {
    const normalized: PageVisibilityConfig = {
      ...mergeWithDefaults(config),
      updatedAt: new Date().toISOString(),
      updatedBy: actorName,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    syncVisibilityToWebsiteContent(normalized);
    window.dispatchEvent(new CustomEvent(VISIBILITY_CHANGED_EVENT, { detail: normalized }));
    return normalized;
  },

  resetToDefault(actorName = 'Administrator'): PageVisibilityConfig {
    const defaults = getDefaultVisibilityConfig();
    defaults.updatedAt = new Date().toISOString();
    defaults.updatedBy = actorName;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
    websiteContentService.resetToJsonDefault();
    window.dispatchEvent(new CustomEvent(VISIBILITY_CHANGED_EVENT, { detail: defaults }));
    return defaults;
  },

  exportJson(): string {
    return `${JSON.stringify(this.getConfig(), null, 2)}\n`;
  },

  importJson(rawJson: string, actorName = 'Administrator'): PageVisibilityConfig {
    const parsed = JSON.parse(rawJson) as Partial<PageVisibilityConfig>;
    if (!parsed || typeof parsed !== 'object' || !parsed.pages) {
      throw new Error('Invalid page visibility JSON format.');
    }
    return this.saveConfig(mergeWithDefaults(parsed), actorName);
  },

  isPageVisible(config: PageVisibilityConfig, pageKey: VisibilityPageKey): boolean {
    if (config.pages[pageKey] === false) return false;
    const content = websiteContentService.getContent();
    if (pageKey === 'testimonials') {
      return content.menu.home.testimonials.isVisible !== false;
    }
    const menuKey = visibilityKeyToMenuKey(pageKey);
    if (menuKey) {
      return content.menu[menuKey].isVisible !== false;
    }
    return true;
  },

  isSectionVisible(
    config: PageVisibilityConfig,
    pageKey: VisibilityPageKey,
    sectionKey: string
  ): boolean {
    if (!this.isPageVisible(config, pageKey)) return false;
    if (config.sections[pageKey]?.[sectionKey] === false) return false;

    const { menu } = websiteContentService.getContent();
    switch (pageKey) {
      case 'home': {
        const h = menu.home;
        const map: Record<string, boolean | undefined> = {
          hero: h.hero.isVisible,
          welcome: h.about.isVisible,
          principalMessage: h.principalMessage.isVisible,
          visionMission: h.visionMission.isVisible,
          inspirations: h.inspirations.isVisible,
          academicPrograms: h.academicPrograms.isVisible,
          academicExcellence: h.academicExcellence.isVisible,
          whyChooseUs: h.whyChooseUs.isVisible,
          facilities: h.facilities.isVisible,
          achievementsAndCoCurricular: h.achievementsAndCoCurricular.isVisible,
          announcements: h.announcements.isVisible,
          news: h.news.isVisible,
          events: h.events.isVisible,
          gallery: h.gallery.isVisible,
          admissionsEnquiry: h.admissionsEnquiry.isVisible,
          testimonials: h.testimonials.isVisible,
          contact: h.contact.isVisible,
        };
        return map[sectionKey] !== false;
      }
      case 'about': {
        const a = menu.aboutus;
        const map: Record<string, boolean | undefined> = {
          banner: a.banner.isVisible,
          introduction: a.introduction.isVisible,
          vision: a.vision.isVisible,
          mission: a.mission.isVisible,
          coreValues: a.coreValues.isVisible,
          inspirations: a.inspirations.isVisible,
          principalMessage: a.principalMessage.isVisible,
          management: a.management.isVisible,
        };
        return map[sectionKey] !== false;
      }
      case 'academics': {
        const a = menu.academic;
        const map: Record<string, boolean | undefined> = {
          banner: a.banner.isVisible,
          philosophy: a.philosophy.isVisible,
          wings: a.wings.isVisible,
          curriculumAndExams: a.curriculumAndExams.isVisible,
        };
        return map[sectionKey] !== false;
      }
      case 'admissions': {
        const a = menu.admission;
        const map: Record<string, boolean | undefined> = {
          banner: a.banner.isVisible,
          procedure: a.admissionProcess.isVisible,
          eligibilityAndDocs: a.eligibilityAndDocs.isVisible,
          faqs: a.faqs.isVisible,
          enquiryForm: a.enquiryForm.isVisible,
        };
        return map[sectionKey] !== false;
      }
      case 'facilities': {
        const f = menu.facilities;
        const map: Record<string, boolean | undefined> = {
          banner: f.banner.isVisible,
          facilitiesGrid: f.facilitiesGrid.isVisible,
        };
        return map[sectionKey] !== false;
      }
      case 'campus-life': {
        const c = menu['campus-life'];
        const map: Record<string, boolean | undefined> = {
          banner: c.banner.isVisible,
          dailyRhythm: c.dailyRhythm.isVisible,
          pillars: c.activities.isVisible,
        };
        return map[sectionKey] !== false;
      }
      case 'news': {
        const n = menu['news-events'];
        const map: Record<string, boolean | undefined> = {
          banner: n.banner.isVisible,
          newsArchive: n.announcements.isVisible,
          circulars: n.circulars.isVisible,
        };
        return map[sectionKey] !== false;
      }
      case 'events': {
        const n = menu['news-events'];
        const map: Record<string, boolean | undefined> = {
          banner: n.banner.isVisible,
          eventsList: n.events.isVisible,
        };
        return map[sectionKey] !== false;
      }
      case 'gallery': {
        const g = menu.gallery;
        const map: Record<string, boolean | undefined> = {
          banner: g.banner.isVisible,
          albums: g.albums.isVisible,
          photos: g.photos.isVisible,
          videos: g.videos.isVisible,
        };
        return map[sectionKey] !== false;
      }
      case 'testimonials':
        return menu.home.testimonials.isVisible !== false;
      case 'contact': {
        const c = menu.contact;
        const map: Record<string, boolean | undefined> = {
          banner: c.banner.isVisible,
          officeDetails: c.contactDetails.isVisible,
          campusMap: c.campusMap.isVisible,
          contactForm: c.contactForm.isVisible,
        };
        return map[sectionKey] !== false;
      }
      default:
        return true;
    }
  },
};
