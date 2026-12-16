import type {
  AcademicProgramsSectionConfig,
  AcademicWing,
  AdmissionEnquiryPayload,
  AdmissionEnquiryRecord,
  AnnouncementItem,
  CircularItem,
  CmsHomeContent,
  ContactEnquiryPayload,
  ContactEnquiryRecord,
  EventItem,
  FacilityItem,
  GalleryAlbum,
  GalleryPhoto,
  GalleryVideo,
  NewsItem,
  PagesContentConfig,
  PaginatedResponse,
  ParentFeedbackPayload,
  SiteConfig,
  TestimonialItem,
} from '@/types';
import { isAnnouncementCurrentlyActive } from '@/utils/announcements';
import { getImageSrc } from '@/utils/media';
import { apiClient, IS_MOCK_API_ENABLED } from './apiClient';
import { websiteContentService } from './websiteContentService';

const ADMISSION_ENQUIRIES_KEY = 'rkm_admission_enquiries_v1';
const CONTACT_ENQUIRIES_KEY = 'rkm_contact_enquiries_v1';

function appendStoredRecord<T>(storageKey: string, record: T): void {
  try {
    const raw = localStorage.getItem(storageKey);
    const list: T[] = raw ? (JSON.parse(raw) as T[]) : [];
    list.unshift(record);
    localStorage.setItem(storageKey, JSON.stringify(list));
  } catch {
    // Ignore localStorage quota or parse errors
  }
}

export const publicService = {
  async getSiteConfig(): Promise<SiteConfig> {
    if (IS_MOCK_API_ENABLED) {
      return websiteContentService.toSiteConfig();
    }
    const { data } = await apiClient.get<SiteConfig>('/public/cms/site');
    return data;
  },

  async getActiveAnnouncements(): Promise<AnnouncementItem[]> {
    const now = new Date();
    if (IS_MOCK_API_ENABLED) {
      const content = websiteContentService.getContent();
      if (content.menu.home.announcements.isVisible === false) {
        return [];
      }
      const announcements = content.menu.home.announcements.items.filter(
        (item) => item.isVisible !== false
      );
      return announcements
        .filter((item) => isAnnouncementCurrentlyActive(item, now))
        .sort((a, b) => b.publish_date.localeCompare(a.publish_date));
    }
    const { data } = await apiClient.get<
      AnnouncementItem[] | { items?: AnnouncementItem[]; announcements?: AnnouncementItem[] }
    >('/announcements/active');
    const list = Array.isArray(data)
      ? data
      : Array.isArray(data?.items)
        ? data.items
        : Array.isArray(data?.announcements)
          ? data.announcements
          : [];
    return list.filter((item) => isAnnouncementCurrentlyActive(item, now));
  },

  async getHomeContent(): Promise<CmsHomeContent> {
    if (IS_MOCK_API_ENABLED) {
      return websiteContentService.toCmsHomeContent();
    }
    const { data } = await apiClient.get<CmsHomeContent>('/public/cms/home');
    return data;
  },

  async getAcademicPrograms(): Promise<AcademicProgramsSectionConfig> {
    if (IS_MOCK_API_ENABLED) {
      return websiteContentService.toAcademicProgramsConfig();
    }
    const { data } = await apiClient.get<AcademicProgramsSectionConfig>(
      '/public/academics/programs'
    );
    return data;
  },

  async getPagesContent(): Promise<PagesContentConfig> {
    if (IS_MOCK_API_ENABLED) {
      return websiteContentService.toPagesContentConfig();
    }
    const { data } = await apiClient.get<PagesContentConfig>('/public/cms/pages');
    return data;
  },

  async getAcademicWings(): Promise<AcademicWing[]> {
    if (IS_MOCK_API_ENABLED) {
      return websiteContentService.toAcademicWings();
    }
    const { data } = await apiClient.get<AcademicWing[]>('/public/academics/wings');
    return data;
  },

  async getFacilities(includeUnavailable = false): Promise<FacilityItem[]> {
    if (IS_MOCK_API_ENABLED) {
      const all = websiteContentService.toFacilities();
      return includeUnavailable ? all : all.filter((f) => f.isAvailable);
    }
    const { data } = await apiClient.get<FacilityItem[]>('/public/facilities', {
      params: { includeUnavailable },
    });
    return data;
  },

  async getNews(params?: {
    search?: string;
    category?: string;
    page?: number;
    pageSize?: number;
    includeDrafts?: boolean;
  }): Promise<PaginatedResponse<NewsItem>> {
    if (IS_MOCK_API_ENABLED) {
      const allNews = websiteContentService.toNews();
      let items = params?.includeDrafts
        ? allNews
        : allNews.filter((n) => n.isPublished);
      if (params?.category && params.category !== 'All') {
        items = items.filter((n) => n.category === params.category);
      }
      if (params?.search) {
        const q = params.search.toLowerCase();
        items = items.filter(
          (n) => n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q)
        );
      }
      const page = params?.page ?? 1;
      const pageSize = params?.pageSize ?? 10;
      const start = (page - 1) * pageSize;
      return {
        items: items.slice(start, start + pageSize),
        total: items.length,
        page,
        pageSize,
        totalPages: Math.max(1, Math.ceil(items.length / pageSize)),
      };
    }
    const { data } = await apiClient.get<PaginatedResponse<NewsItem>>('/public/news', { params });
    return data;
  },

  async getEvents(params?: {
    search?: string;
    category?: string;
    page?: number;
    pageSize?: number;
    includeDrafts?: boolean;
  }): Promise<PaginatedResponse<EventItem>> {
    if (IS_MOCK_API_ENABLED) {
      const allEvents = websiteContentService.toEvents();
      let items = params?.includeDrafts
        ? allEvents
        : allEvents.filter((e) => e.isPublished);
      if (params?.category && params.category !== 'All') {
        items = items.filter((e) => e.category === params.category);
      }
      if (params?.search) {
        const q = params.search.toLowerCase();
        items = items.filter(
          (e) => e.title.toLowerCase().includes(q) || e.summary.toLowerCase().includes(q)
        );
      }
      const page = params?.page ?? 1;
      const pageSize = params?.pageSize ?? 10;
      const start = (page - 1) * pageSize;
      return {
        items: items.slice(start, start + pageSize),
        total: items.length,
        page,
        pageSize,
        totalPages: Math.max(1, Math.ceil(items.length / pageSize)),
      };
    }
    const { data } = await apiClient.get<PaginatedResponse<EventItem>>('/public/events', {
      params,
    });
    return data;
  },

  async getCirculars(params?: {
    audience?: string;
    search?: string;
    includeUnpublished?: boolean;
  }): Promise<CircularItem[]> {
    if (IS_MOCK_API_ENABLED) {
      let items = websiteContentService.toCirculars();
      if (!params?.includeUnpublished) {
        items = items.filter((c) => c.isPublished !== false);
      }
      if (params?.audience && params.audience !== 'All') {
        items = items.filter((c) => c.audience === params.audience || c.audience === 'All');
      }
      if (params?.search) {
        const q = params.search.toLowerCase();
        items = items.filter(
          (c) =>
            c.title.toLowerCase().includes(q) || c.referenceNo.toLowerCase().includes(q)
        );
      }
      return items;
    }
    const { data } = await apiClient.get<CircularItem[]>('/public/circulars', { params });
    return data;
  },

  async getGallery(includeHidden = false): Promise<{
    albums: GalleryAlbum[];
    photos: GalleryPhoto[];
    videos: GalleryVideo[];
  }> {
    if (IS_MOCK_API_ENABLED) {
      const g = websiteContentService.toGallery();
      if (includeHidden) {
        const raw = websiteContentService.getContent().menu.gallery;
        return {
          albums: raw.albums.items.map((album) => ({
            ...album,
            coverUrl: getImageSrc(album.coverUrl),
          })),
          photos: raw.photos.items.map((photo) => ({
            ...photo,
            imageUrl: getImageSrc(photo.imageUrl),
          })),
          videos: raw.videos.items.map((video) => ({
            ...video,
            thumbnailUrl: getImageSrc(video.thumbnailUrl),
          })),
        };
      }
      return {
        albums: g.albums,
        photos: g.photos.filter((p) => p.isVisible !== false),
        videos: g.videos.filter((v) => v.isVisible !== false),
      };
    }
    const { data } = await apiClient.get<{
      albums: GalleryAlbum[];
      photos: GalleryPhoto[];
      videos: GalleryVideo[];
    }>('/public/gallery');
    return data;
  },

  async submitAdmissionEnquiry(payload: AdmissionEnquiryPayload): Promise<AdmissionEnquiryRecord> {
    if (IS_MOCK_API_ENABLED) {
      const record: AdmissionEnquiryRecord = {
        ...payload,
        id: `adm-${Date.now()}`,
        referenceNumber: `SRKM-ADM-2026-${Math.floor(100 + Math.random() * 900)}`,
        status: 'NEW',
        submittedAt: new Date().toISOString(),
      };
      appendStoredRecord(ADMISSION_ENQUIRIES_KEY, record);
      return record;
    }
    const { data } = await apiClient.post<AdmissionEnquiryRecord>(
      '/public/admissions/enquiries',
      payload
    );
    return data;
  },

  async submitContactEnquiry(payload: ContactEnquiryPayload): Promise<ContactEnquiryRecord> {
    if (IS_MOCK_API_ENABLED) {
      const record: ContactEnquiryRecord = {
        ...payload,
        id: `cnt-${Date.now()}`,
        status: 'OPEN',
        submittedAt: new Date().toISOString(),
      };
      appendStoredRecord(CONTACT_ENQUIRIES_KEY, record);
      return record;
    }
    const { data } = await apiClient.post<ContactEnquiryRecord>('/public/contact', payload);
    return data;
  },

  async submitParentFeedback(payload: ParentFeedbackPayload): Promise<TestimonialItem> {
    if (IS_MOCK_API_ENABLED) {
      const testimonials = websiteContentService.toTestimonials();
      const gradeLabel = payload.studentGrade.trim();
      const relation = gradeLabel
        ? gradeLabel.toLowerCase().includes('parent')
          ? gradeLabel
          : `Parent of ${gradeLabel} student`
        : 'Parent';
      const item: TestimonialItem = {
        id: `test-${Date.now()}`,
        authorName: payload.authorName.trim(),
        relation,
        studentGrade: gradeLabel || undefined,
        photoUrl: payload.photoUrl?.trim() || undefined,
        rating: Math.min(5, Math.max(1, payload.rating || 5)),
        content: payload.content.trim(),
        isVerified: false,
        isPublished: false,
        submittedByParentId: payload.submittedByParentId,
        submittedAt: new Date().toISOString(),
      };
      testimonials.unshift(item);
      websiteContentService.saveTestimonials(testimonials);
      return { ...item };
    }
    const { data } = await apiClient.post<TestimonialItem>('/public/testimonials/feedback', payload);
    return data;
  },
};
