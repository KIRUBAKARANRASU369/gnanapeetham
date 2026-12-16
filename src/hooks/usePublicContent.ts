import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { publicService } from '@/services/publicService';
import {
  PUBLIC_PAGE_TO_MENU_KEY,
  WEBSITE_CONTENT_CHANGED_EVENT,
  websiteContentService,
} from '@/services/websiteContentService';
import type { PublicPageKey } from '@/types';
import type { WebsiteContentJson } from '@/types/websiteContent';

export const ACTIVE_ANNOUNCEMENTS_QUERY_KEY = ['announcements', 'active'] as const;

export function useWebsiteContent(): WebsiteContentJson {
  const [content, setContent] = useState<WebsiteContentJson>(() =>
    websiteContentService.getContent()
  );

  useEffect(() => {
    const handleUpdate = (e: Event) => {
      const detail = (e as CustomEvent<WebsiteContentJson>).detail;
      setContent(detail ? structuredClone(detail) : websiteContentService.getContent());
    };
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'rkm_website_content_v1') {
        setContent(websiteContentService.getContent());
      }
    };
    window.addEventListener(WEBSITE_CONTENT_CHANGED_EVENT, handleUpdate);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(WEBSITE_CONTENT_CHANGED_EVENT, handleUpdate);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  return content;
}

export function useSiteConfig() {
  return useQuery({
    queryKey: ['public', 'site-config'],
    queryFn: publicService.getSiteConfig,
    staleTime: 5 * 60 * 1000,
  });
}

export function useActiveAnnouncements() {
  return useQuery({
    queryKey: ACTIVE_ANNOUNCEMENTS_QUERY_KEY,
    queryFn: publicService.getActiveAnnouncements,
    refetchInterval: 60 * 1000,
    refetchOnWindowFocus: true,
    staleTime: 30 * 1000,
  });
}

export function useHomeContent() {
  return useQuery({
    queryKey: ['public', 'home-content'],
    queryFn: publicService.getHomeContent,
    staleTime: 5 * 60 * 1000,
  });
}

export function useAcademicPrograms() {
  return useQuery({
    queryKey: ['public', 'academic-programs'],
    queryFn: publicService.getAcademicPrograms,
    staleTime: 5 * 60 * 1000,
  });
}

export function usePagesContent() {
  return useQuery({
    queryKey: ['public', 'pages-content'],
    queryFn: publicService.getPagesContent,
    staleTime: 5 * 60 * 1000,
  });
}

export function useAcademicWings() {
  return useQuery({
    queryKey: ['public', 'academic-wings'],
    queryFn: publicService.getAcademicWings,
    staleTime: 5 * 60 * 1000,
  });
}

export function useFacilities(includeUnavailable = false) {
  return useQuery({
    queryKey: ['public', 'facilities', includeUnavailable],
    queryFn: () => publicService.getFacilities(includeUnavailable),
    staleTime: 5 * 60 * 1000,
  });
}

export function useNews(params?: {
  search?: string;
  category?: string;
  page?: number;
  pageSize?: number;
  includeDrafts?: boolean;
}) {
  return useQuery({
    queryKey: ['public', 'news', params],
    queryFn: () => publicService.getNews(params),
  });
}

export function useEvents(params?: {
  search?: string;
  category?: string;
  page?: number;
  pageSize?: number;
  includeDrafts?: boolean;
}) {
  return useQuery({
    queryKey: ['public', 'events', params],
    queryFn: () => publicService.getEvents(params),
  });
}

export function useCirculars(params?: {
  audience?: string;
  search?: string;
  includeUnpublished?: boolean;
}) {
  return useQuery({
    queryKey: ['public', 'circulars', params],
    queryFn: () => publicService.getCirculars(params),
  });
}

export function useGallery(includeHidden = false) {
  return useQuery({
    queryKey: ['public', 'gallery', includeHidden],
    queryFn: () => publicService.getGallery(includeHidden),
  });
}

export function usePageSeo(pageKey: PublicPageKey) {
  const { data: siteConfig } = useSiteConfig();
  const websiteContent = useWebsiteContent();

  useEffect(() => {
    const menuKey = PUBLIC_PAGE_TO_MENU_KEY[pageKey];
    const seoEntry =
      siteConfig?.seo?.find((s) => s.pageKey === pageKey) ??
      (menuKey ? websiteContent.menu[menuKey]?.seo : undefined);
    if (!seoEntry) return;

    if (seoEntry.title) {
      document.title = seoEntry.title;
    }

    const updateMeta = (name: string, content: string) => {
      if (!content) return;
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    updateMeta('description', seoEntry.description);
    updateMeta('keywords', seoEntry.keywords);
  }, [siteConfig, websiteContent, pageKey]);
}
