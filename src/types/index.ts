export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  x?: string;
  linkedin?: string;
  youtube?: string;
}

export interface AcademicWing {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  statusNote: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl?: string;
  isAvailable: boolean;
  specifications: string[];
}

export type AnnouncementStatus = 'draft' | 'published' | 'scheduled';

export interface AnnouncementItem {
  id: string;
  title: string;
  description: string;
  link?: string;
  publish_date: string;
  expiry_date?: string | null;
  status: AnnouncementStatus;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  category: 'Announcement' | 'Notice' | 'Academic' | 'Campus';
  summary: string;
  content: string;
  publishedAt: string;
  isPinned?: boolean;
  isPublished: boolean;
  imageUrl?: string;
  attachmentUrl?: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  category: 'Cultural' | 'Academic' | 'Sports' | 'Spiritual' | 'Community';
  summary: string;
  description: string;
  imageUrl?: string;
  isPublished: boolean;
}

export interface CircularItem {
  id: string;
  referenceNo: string;
  title: string;
  audience: 'All' | 'Parents' | 'Students' | 'Staff';
  publishedAt: string;
  summary: string;
  documentUrl?: string;
  isPublished?: boolean;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  category: string;
  date: string;
  description: string;
  coverUrl: string;
  photoCount: number;
}

export interface GalleryPhoto {
  id: string;
  albumId: string;
  title: string;
  category: string;
  imageUrl: string;
  caption: string;
  takenAt: string;
  isVisible?: boolean;
  sortOrder?: number;
}

export interface GalleryVideo {
  id: string;
  title: string;
  category: string;
  duration: string;
  thumbnailUrl: string;
  videoUrl: string;
  description: string;
  publishedAt: string;
  isVisible?: boolean;
  sortOrder?: number;
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  relation: string;
  studentGrade?: string;
  photoUrl?: string;
  rating?: number;
  content: string;
  isVerified: boolean;
  isPublished: boolean;
}

export interface ApprovedDocument {
  id: string;
  title: string;
  category: string;
  publishedAt: string;
  fileUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export type CmsIconKey =
  | 'puzzle'
  | 'book-open'
  | 'calculator'
  | 'palette'
  | 'heart-handshake'
  | 'languages'
  | 'compass'
  | 'sparkles'
  | 'users'
  | 'flask-conical'
  | 'trophy'
  | 'sun'
  | 'music'
  | 'award';

export interface AcademicProgramFeature {
  title: string;
  detail: string;
  iconKey: CmsIconKey;
}

export interface AdmissionStepItem {
  id: string;
  step: string;
  title: string;
  description: string;
}

export interface CampusLifePillarItem {
  id: string;
  title: string;
  category: string;
  description: string;
  iconKey: CmsIconKey;
}

export interface AdmissionEnquiryPayload {
  studentName: string;
  dateOfBirth: string;
  applyingForStage: string;
  parentName: string;
  email: string;
  phone: string;
  previousSchool?: string;
  city: string;
  message?: string;
}

export interface AdmissionEnquiryRecord extends AdmissionEnquiryPayload {
  id: string;
  referenceNumber: string;
  status: 'NEW';
  submittedAt: string;
  persisted: boolean;
  persistenceMode: 'webhook' | 'ephemeral';
  persistenceNotice: string;
}

export interface ContactEnquiryPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface ContactEnquiryRecord extends ContactEnquiryPayload {
  id: string;
  referenceNumber: string;
  status: 'OPEN';
  submittedAt: string;
  persisted: boolean;
  persistenceMode: 'webhook' | 'ephemeral';
  persistenceNotice: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
