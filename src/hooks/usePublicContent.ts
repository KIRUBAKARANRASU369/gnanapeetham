import { useQuery } from '@tanstack/react-query';
import { publicService } from '@/services/publicService';
import { cmsService } from '@/services/cmsService';

export const ACTIVE_ANNOUNCEMENTS_QUERY_KEY = ['announcements', 'active'] as const;
export const ADMIN_ANNOUNCEMENTS_QUERY_KEY = ['cms', 'announcements'] as const;

export function useActiveAnnouncements() {
  return useQuery({
    queryKey: ACTIVE_ANNOUNCEMENTS_QUERY_KEY,
    queryFn: publicService.getActiveAnnouncements,
    refetchInterval: 60 * 1000,
    refetchOnWindowFocus: true,
    staleTime: 30 * 1000,
  });
}

export function useAdminAnnouncements() {
  return useQuery({
    queryKey: ADMIN_ANNOUNCEMENTS_QUERY_KEY,
    queryFn: cmsService.getAllAnnouncements,
  });
}

export function useHomeContent() {
  return useQuery({
    queryKey: ['public', 'home-content'],
    queryFn: publicService.getHomeContent,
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

export function useCirculars(params?: { audience?: string; search?: string }) {
  return useQuery({
    queryKey: ['public', 'circulars', params],
    queryFn: () => publicService.getCirculars(params),
  });
}

export function useGallery() {
  return useQuery({
    queryKey: ['public', 'gallery'],
    queryFn: publicService.getGallery,
  });
}
