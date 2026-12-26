import websiteContentJson from '@/data/website-content.json';
import type {
  MenuBaseConfig,
  MenuKey,
  VisibleAnnouncementItem,
  VisibleCircularItem,
  WebsiteContentJson,
  WebsiteEventItem,
  WebsiteFacilityItem,
  WebsiteGalleryAlbum,
  WebsiteGalleryPhoto,
  WebsiteGalleryVideo,
  WebsiteNewsItem,
} from '@/types/websiteContent';
import { isAnnouncementCurrentlyActive } from '@/utils/announcements';

export interface NavMenuItem {
  key: MenuKey;
  title: string;
  path: string;
  order: number;
  isVisible: boolean;
  footerGroup?: 'quick' | 'community';
  footerLabel?: string;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/**
 * Single Source of Truth loader for `src/data/website-content.json`.
 * Preserves the original JSON structure and all visibility flags without duplication.
 */
export function getWebsiteContent(): WebsiteContentJson {
  return websiteContentJson as unknown as WebsiteContentJson;
}

export function getBranding() {
  return getWebsiteContent().menu.home.branding;
}

export function getContactDetails() {
  return getWebsiteContent().menu.contact.contactDetails;
}

export function getCampusMap() {
  return getWebsiteContent().menu.contact.campusMap;
}

export function getOrderedMenus(content: WebsiteContentJson = getWebsiteContent()): NavMenuItem[] {
  return (Object.entries(content.menu) as [MenuKey, MenuBaseConfig][])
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
}

export function isMenuVisible(
  menuKey: MenuKey,
  content: WebsiteContentJson = getWebsiteContent()
): boolean {
  const entry = content.menu[menuKey];
  if (!entry || entry.isVisible === false) return false;
  if (menuKey === 'news-events') {
    const ne = content.menu['news-events'];
    return (
      ne.announcements.isVisible !== false ||
      ne.events.isVisible !== false ||
      ne.circulars.isVisible !== false
    );
  }
  return true;
}

export function getVisibleMenus(content: WebsiteContentJson = getWebsiteContent()): NavMenuItem[] {
  return getOrderedMenus(content).filter((m) => isMenuVisible(m.key, content));
}

export function getFooterLinks(
  group: 'quick' | 'community',
  content: WebsiteContentJson = getWebsiteContent()
): NavMenuItem[] {
  return getVisibleMenus(content).filter((m) => m.footerGroup === group);
}

export function getActiveAnnouncements(
  now: Date = new Date(),
  content: WebsiteContentJson = getWebsiteContent()
): VisibleAnnouncementItem[] {
  const section = content.menu.home.announcements;
  if (section.isVisible === false) {
    return [];
  }

  return section.items
    .filter((item) => item.isVisible !== false)
    .filter((item) => isAnnouncementCurrentlyActive(item, now))
    .sort((a, b) => b.publish_date.localeCompare(a.publish_date));
}

export function getFacilities(
  includeUnavailable = false,
  content: WebsiteContentJson = getWebsiteContent()
): WebsiteFacilityItem[] {
  return content.menu.facilities.facilityItems.filter(
    (f) => f.isVisible !== false && (includeUnavailable || f.isAvailable)
  );
}

export function getNewsItems(
  params?: {
    search?: string;
    category?: string;
    page?: number;
    pageSize?: number;
    includeDrafts?: boolean;
  },
  content: WebsiteContentJson = getWebsiteContent()
): PaginatedResult<WebsiteNewsItem> {
  let items = content.menu['news-events'].announcements.items.filter(
    (n) => n.isVisible !== false && (params?.includeDrafts || n.isPublished)
  );

  if (params?.category && params.category !== 'All') {
    items = items.filter((n) => n.category === params.category);
  }

  if (params?.search) {
    const q = params.search.trim().toLowerCase();
    if (q) {
      items = items.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.summary.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q)
      );
    }
  }

  const page = Math.max(1, params?.page ?? 1);
  const pageSize = Math.max(1, params?.pageSize ?? 10);
  const start = (page - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    total: items.length,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(items.length / pageSize)),
  };
}

export function getEventItems(
  params?: {
    search?: string;
    category?: string;
    page?: number;
    pageSize?: number;
    includeDrafts?: boolean;
  },
  content: WebsiteContentJson = getWebsiteContent()
): PaginatedResult<WebsiteEventItem> {
  let items = content.menu['news-events'].events.items.filter(
    (e) => e.isVisible !== false && (params?.includeDrafts || e.isPublished)
  );

  if (params?.category && params.category !== 'All') {
    items = items.filter((e) => e.category === params.category);
  }

  if (params?.search) {
    const q = params.search.trim().toLowerCase();
    if (q) {
      items = items.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.summary.toLowerCase().includes(q) ||
          e.venue.toLowerCase().includes(q)
      );
    }
  }

  const page = Math.max(1, params?.page ?? 1);
  const pageSize = Math.max(1, params?.pageSize ?? 10);
  const start = (page - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    total: items.length,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(items.length / pageSize)),
  };
}

export function getCircularItems(
  params?: {
    audience?: string;
    search?: string;
    includeUnpublished?: boolean;
  },
  content: WebsiteContentJson = getWebsiteContent()
): VisibleCircularItem[] {
  let items = content.menu['news-events'].circulars.items.filter(
    (c) => c.isVisible !== false && (params?.includeUnpublished || c.isPublished !== false)
  );

  if (params?.audience && params.audience !== 'All') {
    items = items.filter((c) => c.audience === params.audience || c.audience === 'All');
  }

  if (params?.search) {
    const q = params.search.trim().toLowerCase();
    if (q) {
      items = items.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.referenceNo.toLowerCase().includes(q) ||
          c.summary.toLowerCase().includes(q)
      );
    }
  }

  return items;
}

export function getGalleryData(content: WebsiteContentJson = getWebsiteContent()): {
  albums: WebsiteGalleryAlbum[];
  photos: WebsiteGalleryPhoto[];
  videos: WebsiteGalleryVideo[];
} {
  const g = content.menu.gallery;
  return {
    albums: g.albums.items.filter((a) => a.isVisible !== false),
    photos: g.photos.items.filter((p) => p.isVisible !== false),
    videos: g.videos.items.filter((v) => v.isVisible !== false),
  };
}
