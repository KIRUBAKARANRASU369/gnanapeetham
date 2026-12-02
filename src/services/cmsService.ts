import type {
  AnnouncementItem,
  AnnouncementPayload,
  ApprovedDocument,
  CmsHomeContent,
  EventItem,
  FacilityItem,
  GalleryAlbum,
  GalleryPhoto,
  GalleryVideo,
  NewsItem,
  TestimonialItem,
} from '@/types';
import { apiClient, IS_MOCK_API_ENABLED } from './apiClient';
import { getMockDb, persistMockDb } from './mockStore';

const wait = (ms = 160) => new Promise((r) => setTimeout(r, ms));

export const cmsService = {
  async getAllAnnouncements(): Promise<AnnouncementItem[]> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      return [...getMockDb().announcements];
    }
    const { data } = await apiClient.get<
      AnnouncementItem[] | { items?: AnnouncementItem[]; announcements?: AnnouncementItem[] }
    >('/cms/announcements');
    return Array.isArray(data)
      ? data
      : Array.isArray(data?.items)
        ? data.items
        : Array.isArray(data?.announcements)
          ? data.announcements
          : [];
  },

  async createAnnouncement(payload: AnnouncementPayload): Promise<AnnouncementItem> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const nowIso = new Date().toISOString();
      const item: AnnouncementItem = {
        ...payload,
        id: `ann-${Date.now()}`,
        created_at: nowIso,
        updated_at: nowIso,
      };
      db.announcements.unshift(item);
      persistMockDb();
      return { ...item };
    }
    const { data } = await apiClient.post<AnnouncementItem>('/cms/announcements', payload);
    return data;
  },

  async updateAnnouncement(
    id: string,
    patch: Partial<AnnouncementPayload>
  ): Promise<AnnouncementItem> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const idx = db.announcements.findIndex((a) => a.id === id);
      if (idx === -1) throw new Error('Announcement not found');
      const updated: AnnouncementItem = {
        ...db.announcements[idx],
        ...patch,
        updated_at: new Date().toISOString(),
      };
      db.announcements[idx] = updated;
      persistMockDb();
      return { ...updated };
    }
    const { data } = await apiClient.put<AnnouncementItem>(`/cms/announcements/${id}`, patch);
    return data;
  },

  async toggleAnnouncementActive(id: string): Promise<AnnouncementItem> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const target = db.announcements.find((a) => a.id === id);
      if (!target) throw new Error('Announcement not found');
      target.is_active = !target.is_active;
      target.updated_at = new Date().toISOString();
      persistMockDb();
      return { ...target };
    }
    const { data } = await apiClient.patch<AnnouncementItem>(
      `/cms/announcements/${id}/toggle-active`
    );
    return data;
  },

  async deleteAnnouncement(id: string): Promise<void> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      db.announcements = db.announcements.filter((a) => a.id !== id);
      persistMockDb();
      return;
    }
    await apiClient.delete(`/cms/announcements/${id}`);
  },

  async updateHomeContent(patch: Partial<CmsHomeContent>): Promise<CmsHomeContent> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      db.cmsHome = { ...db.cmsHome, ...patch };
      persistMockDb();
      return structuredClone(db.cmsHome);
    }
    const { data } = await apiClient.put<CmsHomeContent>('/cms/home', patch);
    return data;
  },

  async createNews(payload: Omit<NewsItem, 'id' | 'slug'>): Promise<NewsItem> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const item: NewsItem = {
        ...payload,
        id: `news-${Date.now()}`,
        slug: payload.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      };
      db.news.unshift(item);
      persistMockDb();
      return item;
    }
    const { data } = await apiClient.post<NewsItem>('/cms/news', payload);
    return data;
  },

  async toggleNewsPublish(id: string): Promise<NewsItem> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const target = db.news.find((n) => n.id === id);
      if (!target) throw new Error('News item not found');
      target.isPublished = !target.isPublished;
      persistMockDb();
      return { ...target };
    }
    const { data } = await apiClient.patch<NewsItem>(`/cms/news/${id}/toggle-publish`);
    return data;
  },

  async deleteNews(id: string): Promise<void> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      db.news = db.news.filter((n) => n.id !== id);
      persistMockDb();
      return;
    }
    await apiClient.delete(`/cms/news/${id}`);
  },

  async createEvent(payload: Omit<EventItem, 'id'>): Promise<EventItem> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const item: EventItem = { ...payload, id: `evt-${Date.now()}` };
      db.events.unshift(item);
      persistMockDb();
      return item;
    }
    const { data } = await apiClient.post<EventItem>('/cms/events', payload);
    return data;
  },

  async deleteEvent(id: string): Promise<void> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      db.events = db.events.filter((e) => e.id !== id);
      persistMockDb();
      return;
    }
    await apiClient.delete(`/cms/events/${id}`);
  },

  async deleteCircular(id: string): Promise<void> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      db.circulars = db.circulars.filter((c) => c.id !== id);
      persistMockDb();
      return;
    }
    await apiClient.delete(`/cms/circulars/${id}`);
  },

  async createAlbum(payload: Omit<GalleryAlbum, 'id' | 'photoCount'>): Promise<GalleryAlbum> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const album: GalleryAlbum = { ...payload, id: `alb-${Date.now()}`, photoCount: 0 };
      db.albums.unshift(album);
      persistMockDb();
      return album;
    }
    const { data } = await apiClient.post<GalleryAlbum>('/cms/gallery/albums', payload);
    return data;
  },

  async addPhoto(payload: Omit<GalleryPhoto, 'id'>): Promise<GalleryPhoto> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const photo: GalleryPhoto = { ...payload, id: `pho-${Date.now()}` };
      db.photos.unshift(photo);
      const alb = db.albums.find((a) => a.id === payload.albumId);
      if (alb) alb.photoCount += 1;
      persistMockDb();
      return photo;
    }
    const { data } = await apiClient.post<GalleryPhoto>('/cms/gallery/photos', payload);
    return data;
  },

  async deletePhoto(id: string): Promise<void> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      db.photos = db.photos.filter((p) => p.id !== id);
      persistMockDb();
      return;
    }
    await apiClient.delete(`/cms/gallery/photos/${id}`);
  },

  async addVideo(payload: Omit<GalleryVideo, 'id'>): Promise<GalleryVideo> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const video: GalleryVideo = { ...payload, id: `vid-${Date.now()}` };
      db.videos.unshift(video);
      persistMockDb();
      return video;
    }
    const { data } = await apiClient.post<GalleryVideo>('/cms/gallery/videos', payload);
    return data;
  },

  async deleteVideo(id: string): Promise<void> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      db.videos = db.videos.filter((v) => v.id !== id);
      persistMockDb();
      return;
    }
    await apiClient.delete(`/cms/gallery/videos/${id}`);
  },

  async addTestimonial(payload: Omit<TestimonialItem, 'id'>): Promise<TestimonialItem> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const item: TestimonialItem = { ...payload, id: `test-${Date.now()}` };
      db.cmsHome.testimonials.unshift(item);
      persistMockDb();
      return item;
    }
    const { data } = await apiClient.post<TestimonialItem>('/cms/testimonials', payload);
    return data;
  },

  async updateTestimonial(
    id: string,
    patch: Partial<Omit<TestimonialItem, 'id'>>
  ): Promise<TestimonialItem> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const idx = db.cmsHome.testimonials.findIndex((t) => t.id === id);
      if (idx === -1) throw new Error('Testimonial not found');
      const updated: TestimonialItem = { ...db.cmsHome.testimonials[idx], ...patch };
      db.cmsHome.testimonials[idx] = updated;
      persistMockDb();
      return { ...updated };
    }
    const { data } = await apiClient.put<TestimonialItem>(`/cms/testimonials/${id}`, patch);
    return data;
  },

  async deleteTestimonial(id: string): Promise<void> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      db.cmsHome.testimonials = db.cmsHome.testimonials.filter((t) => t.id !== id);
      persistMockDb();
      return;
    }
    await apiClient.delete(`/cms/testimonials/${id}`);
  },

  async addApprovedDocument(payload: Omit<ApprovedDocument, 'id'>): Promise<ApprovedDocument> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const doc: ApprovedDocument = { ...payload, id: `doc-${Date.now()}` };
      db.cmsHome.documents.unshift(doc);
      persistMockDb();
      return doc;
    }
    const { data } = await apiClient.post<ApprovedDocument>('/cms/documents', payload);
    return data;
  },

  async deleteApprovedDocument(id: string): Promise<void> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      db.cmsHome.documents = db.cmsHome.documents.filter((d) => d.id !== id);
      persistMockDb();
      return;
    }
    await apiClient.delete(`/cms/documents/${id}`);
  },

  async addAchievement(payload: {
    title: string;
    category: string;
    year: string;
    description: string;
  }) {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const item = { ...payload, id: `ach-${Date.now()}` };
      db.cmsHome.achievements.unshift(item);
      persistMockDb();
      return item;
    }
    const { data } = await apiClient.post('/cms/achievements', payload);
    return data;
  },

  async deleteAchievement(id: string): Promise<void> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      db.cmsHome.achievements = db.cmsHome.achievements.filter((a) => a.id !== id);
      persistMockDb();
      return;
    }
    await apiClient.delete(`/cms/achievements/${id}`);
  },

  async toggleFacilityAvailability(id: string): Promise<FacilityItem> {
    if (IS_MOCK_API_ENABLED) {
      await wait();
      const db = getMockDb();
      const fac = db.facilities.find((f) => f.id === id);
      if (!fac) throw new Error('Facility not found');
      fac.isAvailable = !fac.isAvailable;
      persistMockDb();
      return { ...fac };
    }
    const { data } = await apiClient.patch<FacilityItem>(`/cms/facilities/${id}/toggle`);
    return data;
  },
};
