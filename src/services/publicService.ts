import type {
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
  PaginatedResponse,
  ParentFeedbackPayload,
  TestimonialItem,
} from '@/types';
import { isAnnouncementCurrentlyActive } from '@/utils/announcements';
import { apiClient, IS_MOCK_API_ENABLED } from './apiClient';
import { getMockDb, persistMockDb } from './mockStore';

const wait = (ms = 140) => new Promise((r) => setTimeout(r, ms));

export const publicService = {
  async getActiveAnnouncements(): Promise<AnnouncementItem[]> {
    const now = new Date();
    if (IS_MOCK_API_ENABLED) {
      await wait();
      return getMockDb()
        .announcements.filter((item) => isAnnouncementCurrentlyActive(item, now))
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
      await wait();
      return structuredClone(getMockDb().cmsHome);
    }
    const { data } = await apiClient.get<CmsHomeContent>('/public/cms/home');
    return data;
  },

  async getAcademicWings(): Promise<AcademicWing[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      return [...getMockDb().academicWings];
    }
    const { data } = await apiClient.get<AcademicWing[]>('/public/academics/wings');
    return data;
  },

  async getFacilities(includeUnavailable = false): Promise<FacilityItem[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const all = getMockDb().facilities;
      return includeUnavailable ? [...all] : all.filter((f) => f.isAvailable);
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
      await wait();
      let items = params?.includeDrafts
        ? [...getMockDb().news]
        : getMockDb().news.filter((n) => n.isPublished);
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
      await wait();
      let items = params?.includeDrafts
        ? [...getMockDb().events]
        : getMockDb().events.filter((e) => e.isPublished);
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

  async getCirculars(params?: { audience?: string; search?: string }): Promise<CircularItem[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      let items = [...getMockDb().circulars];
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

  async getGallery(): Promise<{
    albums: GalleryAlbum[];
    photos: GalleryPhoto[];
    videos: GalleryVideo[];
  }> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      return {
        albums: [...db.albums],
        photos: [...db.photos],
        videos: [...db.videos],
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
      await wait(240);
      const db = getMockDb();
      const record: AdmissionEnquiryRecord = {
        ...payload,
        id: `adm-${Date.now()}`,
        referenceNumber: `SRKM-ADM-2026-${Math.floor(100 + Math.random() * 900)}`,
        status: 'NEW',
        submittedAt: new Date().toISOString(),
      };
      db.admissionEnquiries.unshift(record);
      persistMockDb();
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
      await wait(220);
      const db = getMockDb();
      const record: ContactEnquiryRecord = {
        ...payload,
        id: `cnt-${Date.now()}`,
        status: 'OPEN',
        submittedAt: new Date().toISOString(),
      };
      db.contactEnquiries.unshift(record);
      persistMockDb();
      return record;
    }
    const { data } = await apiClient.post<ContactEnquiryRecord>('/public/contact', payload);
    return data;
  },

  async submitParentFeedback(payload: ParentFeedbackPayload): Promise<TestimonialItem> {
    if (IS_MOCK_API_ENABLED) {
      await wait(200);
      const db = getMockDb();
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
      db.cmsHome.testimonials.unshift(item);
      persistMockDb();
      return { ...item };
    }
    const { data } = await apiClient.post<TestimonialItem>('/public/testimonials/feedback', payload);
    return data;
  },
};
