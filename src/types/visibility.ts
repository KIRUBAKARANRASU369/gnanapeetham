export type VisibilityPageKey =
  | 'home'
  | 'about'
  | 'academics'
  | 'admissions'
  | 'facilities'
  | 'campus-life'
  | 'news'
  | 'events'
  | 'gallery'
  | 'testimonials'
  | 'contact';

export interface VisibilitySectionMeta {
  key: string;
  label: string;
  description: string;
}

export interface VisibilityPageMeta {
  key: VisibilityPageKey;
  name: string;
  url: string;
  description: string;
  sections: VisibilitySectionMeta[];
}

export interface PageVisibilityConfig {
  pages: Record<VisibilityPageKey, boolean>;
  sections: Record<string, Record<string, boolean>>;
  lastModified: Record<string, string>;
  adminAllowedPages: VisibilityPageKey[];
  updatedAt: string;
  updatedBy: string;
}
