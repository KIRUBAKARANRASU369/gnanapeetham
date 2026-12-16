import { useCallback, useEffect, useState } from 'react';
import {
  pageVisibilityService,
  VISIBILITY_CHANGED_EVENT,
} from '@/services/pageVisibilityService';
import {
  WEBSITE_CONTENT_CHANGED_EVENT,
  websiteContentService,
} from '@/services/websiteContentService';
import type { PageVisibilityConfig, VisibilityPageKey } from '@/types/visibility';
import type { MenuKey } from '@/types/websiteContent';

export function usePageVisibility() {
  const [config, setConfig] = useState<PageVisibilityConfig>(() =>
    pageVisibilityService.getConfig()
  );
  const [, setContentVersion] = useState(0);

  useEffect(() => {
    const handleUpdate = (e: Event) => {
      const detail = (e as CustomEvent<PageVisibilityConfig>).detail;
      setConfig(detail ?? pageVisibilityService.getConfig());
    };
    const handleContentUpdate = () => {
      setContentVersion((v) => v + 1);
    };
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'srkm_page_visibility_v1') {
        setConfig(pageVisibilityService.getConfig());
      }
      if (e.key === 'rkm_website_content_v1') {
        setContentVersion((v) => v + 1);
      }
    };
    window.addEventListener(VISIBILITY_CHANGED_EVENT, handleUpdate);
    window.addEventListener(WEBSITE_CONTENT_CHANGED_EVENT, handleContentUpdate);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(VISIBILITY_CHANGED_EVENT, handleUpdate);
      window.removeEventListener(WEBSITE_CONTENT_CHANGED_EVENT, handleContentUpdate);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const isPageVisible = useCallback(
    (pageKey: VisibilityPageKey) => pageVisibilityService.isPageVisible(config, pageKey),
    [config]
  );

  const isSectionVisible = useCallback(
    (pageKey: VisibilityPageKey, sectionKey: string) =>
      pageVisibilityService.isSectionVisible(config, pageKey, sectionKey),
    [config]
  );

  const isMenuVisible = useCallback(
    (menuKey: MenuKey) => {
      const content = websiteContentService.getContent();
      if (content.menu[menuKey]?.isVisible === false) return false;
      if (menuKey === 'news-events') {
        return (
          pageVisibilityService.isPageVisible(config, 'news') ||
          pageVisibilityService.isPageVisible(config, 'events')
        );
      }
      const map: Record<Exclude<MenuKey, 'news-events'>, VisibilityPageKey> = {
        home: 'home',
        aboutus: 'about',
        academic: 'academics',
        admission: 'admissions',
        facilities: 'facilities',
        'campus-life': 'campus-life',
        gallery: 'gallery',
        contact: 'contact',
      };
      return pageVisibilityService.isPageVisible(config, map[menuKey]);
    },
    [config]
  );

  return {
    config,
    isPageVisible,
    isSectionVisible,
    isMenuVisible,
    refresh: () => {
      setConfig(pageVisibilityService.getConfig());
      setContentVersion((v) => v + 1);
    },
  };
}
