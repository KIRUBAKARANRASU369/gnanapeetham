export type UserRole =
  | 'SUPER_ADMIN'
  | 'SCHOOL_ADMIN'
  | 'PRINCIPAL'
  | 'VICE_PRINCIPAL'
  | 'TEACHER'
  | 'ACCOUNTANT'
  | 'OFFICE_STAFF'
  | 'ADMINISTRATIVE_STAFF'
  | 'SECURITY_STAFF'
  | 'TRANSPORT_STAFF'
  | 'LIBRARY_STAFF'
  | 'LABORATORY_STAFF'
  | 'MAINTENANCE_STAFF'
  | 'HOUSEKEEPING_STAFF'
  | 'OTHER_SUPPORT_STAFF'
  | 'STUDENT'
  | 'PARENT'
  | 'GUEST';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  avatarUrl?: string;
  phone?: string;
  designation?: string;
  linkedStudentIds?: string[];
  classSectionId?: string;
  department?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
  expiresAt?: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: AuthUser;
  tokens: AuthTokens;
}

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  x?: string;
  linkedin?: string;
  youtube?: string;
}

export interface SchoolContactInfo {
  schoolName: string;
  motto: string;
  affiliationLabel: string;
  addressLine1: string;
  addressLine2: string;
  cityStatePin: string;
  phonePrimary: string;
  phoneAdmissions: string;
  emailGeneral: string;
  emailAdmissions: string;
  officeHours: string;
  mapEmbedUrl: string;
  mapDirectionsUrl: string;
  socialLinks?: SocialLinks;
}

export interface HeroBannerConfig {
  heading: string;
  subheading: string;
  primaryCtaLabel: string;
  primaryCtaPath: string;
  secondaryCtaLabel: string;
  secondaryCtaPath: string;
  imageUrl: string;
  slides?: string[];
  badgeText: string;
}

export interface PrincipalMessageConfig {
  name: string;
  designation: string;
  quote: string;
  messageParagraphs: string[];
  photoUrl?: string;
}

export interface InspirationFigure {
  id: string;
  name: string;
  epithet: string;
  quote: string;
  description: string;
  imageUrl?: string;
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

export type AnnouncementPayload = Omit<AnnouncementItem, 'id' | 'created_at' | 'updated_at'>;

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
  submittedByParentId?: string;
  submittedAt?: string;
}

export interface ParentFeedbackPayload {
  authorName: string;
  studentGrade: string;
  rating: number;
  content: string;
  photoUrl?: string;
  submittedByParentId?: string;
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

export interface SeoMetadata {
  pageKey: string;
  title: string;
  description: string;
  keywords: string;
}

export interface PageBannerConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export type PublicPageKey =
  | 'home'
  | 'about'
  | 'academics'
  | 'admissions'
  | 'facilities'
  | 'campus-life'
  | 'gallery'
  | 'news-events'
  | 'contact';

export interface SiteConfig {
  schoolName: string;
  shortTitle: string;
  subtitle: string;
  motto: string;
  footerQuote: string;
  copyrightText: string;
  logoUrl: string;
  academicYear: string;
  contact: SchoolContactInfo;
  pageBanners: Record<Exclude<PublicPageKey, 'home'>, PageBannerConfig>;
  seo: SeoMetadata[];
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

export interface AcademicProgramPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface AcademicProgramItem {
  id: string;
  tabLabel: string;
  stageTitle: string;
  ageGroup: string;
  nepStage: string;
  description: string;
  features: AcademicProgramFeature[];
  activities: string[];
  photos: AcademicProgramPhoto[];
}

export interface AcademicProgramsSectionConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  programs: AcademicProgramItem[];
}

export interface AboutPageConfig {
  profileSectionEyebrow: string;
  profileSectionTitle: string;
  institutionalHistoryTitle: string;
  institutionalHistoryBody: string;
  philosophyEyebrow: string;
  philosophyTitle: string;
  philosophySubtitle: string;
  governanceTitle: string;
  governanceDescription: string;
  governingTrustLabel: string;
  governingTrustName: string;
}

export interface AcademicsPageConfig {
  philosophyEyebrow: string;
  philosophyTitle: string;
  philosophyBody: string;
  confirmationNotice: string;
  methodologiesTitle: string;
  methodologies: string[];
  wingsEyebrow: string;
  wingsTitle: string;
  examSystemTitle: string;
  examSystemBody: string;
  calendarTitle: string;
  calendarBody: string;
  resourcesTitle: string;
  resourcesBody: string;
}

export interface AdmissionStepItem {
  id: string;
  step: string;
  title: string;
  description: string;
}

export interface AdmissionsPageConfig {
  procedureEyebrow: string;
  procedureTitle: string;
  procedureSubtitle: string;
  steps: AdmissionStepItem[];
  eligibilityTitle: string;
  eligibilityBody: string;
  requiredDocumentsTitle: string;
  requiredDocuments: string[];
  feeInfoTitle: string;
  feeInfoBody: string;
}

export interface CampusLifePillarItem {
  id: string;
  title: string;
  category: string;
  description: string;
  iconKey: CmsIconKey;
}

export interface CampusLifePageConfig {
  dailyRhythmEyebrow: string;
  dailyRhythmTitle: string;
  dailyRhythmBody: string;
  dailyRhythmImages: { src: string; alt: string }[];
  pillarsEyebrow: string;
  pillarsTitle: string;
  pillars: CampusLifePillarItem[];
}

export interface PagesContentConfig {
  aboutPage: AboutPageConfig;
  academicsPage: AcademicsPageConfig;
  admissionsPage: AdmissionsPageConfig;
  campusLifePage: CampusLifePageConfig;
  faqs: FaqItem[];
  documents: ApprovedDocument[];
}

export interface CmsHomeContent {
  hero: HeroBannerConfig;
  welcomeTitle: string;
  welcomeBody: string[];
  aboutCardBadge?: string;
  aboutCardTitle?: string;
  aboutSummary: string;
  vision: string;
  mission: string[];
  coreValues: { title: string; description: string }[];
  whyChooseUs: { title: string; description: string }[];
  principalMessage: PrincipalMessageConfig;
  inspirations: InspirationFigure[];
  coCurricularHighlights: { title: string; category: string; description: string }[];
  admissionBannerNote: string;
  contact: SchoolContactInfo;
  achievementsNote: string;
  achievements: { id: string; title: string; category: string; year: string; description: string }[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  documents: ApprovedDocument[];
  seo: SeoMetadata[];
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
  status:
    | 'NEW'
    | 'UNDER_REVIEW'
    | 'INTERACTION_SCHEDULED'
    | 'APPROVED'
    | 'REJECTED'
    | 'ENROLLED'
    | 'ARCHIVED';
  submittedAt: string;
  remarks?: string;
  interactionDate?: string;
  interactionTime?: string;
  interactionNotes?: string;
  enrolledStudentId?: string;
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
  status: 'OPEN' | 'RESOLVED';
  submittedAt: string;
}

export interface StudentRecord {
  id: string;
  admissionNo: string;
  fullName: string;
  academicYear?: string;
  admissionDate?: string;
  classSectionId: string;
  className: string;
  sectionName: string;
  rollNumber: number;
  parentId: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  guardianRelation?: string;
  emergencyContact?: string;
  gender: 'Male' | 'Female' | 'Other';
  dateOfBirth: string;
  bloodGroup?: string;
  address?: string;
  previousSchool?: string;
  attendancePercentage: number;
  status: 'ACTIVE' | 'INACTIVE' | 'ALUMNI';
}

export interface TeacherRecord {
  id: string;
  employeeCode: string;
  fullName: string;
  email: string;
  phone: string;
  department: string;
  designation?: string;
  qualification: string;
  experienceYears?: number;
  joiningDate?: string;
  employmentType?: 'FULL_TIME' | 'PART_TIME' | 'VISITING';
  address?: string;
  assignedClasses: string[];
  subjects: string[];
  status: 'ACTIVE' | 'ON_LEAVE' | 'INACTIVE';
}

export interface ParentRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  alternatePhone?: string;
  relationship?: string;
  occupation: string;
  address?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  emergencyContactRelation?: string;
  linkedStudents: { id: string; fullName: string; className: string }[];
}

export interface ClassSectionRecord {
  id: string;
  className: string;
  sectionName: string;
  academicYear?: string;
  classTeacherId: string;
  classTeacherName: string;
  roomNumber: string;
  capacity: number;
  enrolledCount: number;
}

export interface SubjectRecord {
  id: string;
  code: string;
  name: string;
  department: string;
  applicableStage: string;
  creditsOrPeriods: number;
}

export interface ClassSubjectAssignment {
  id: string;
  classSectionId: string;
  className: string;
  subjectId: string;
  subjectCode: string;
  subjectName: string;
  teacherId: string;
  teacherName: string;
  periodsPerWeek: number;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  academicYear?: string;
  studentId: string;
  studentName: string;
  classSectionId: string;
  className: string;
  status: 'PRESENT' | 'ABSENT' | 'LATE' | 'HALF_DAY' | 'EXCUSED';
  checkInTime?: string;
  checkOutTime?: string;
  markedBy: string;
  remarks?: string;
}

export interface HomeworkRecord {
  id: string;
  title: string;
  subject: string;
  classSectionId: string;
  className: string;
  assignedBy: string;
  assignedDate: string;
  dueDate: string;
  description: string;
  submissionStatus?: 'PENDING' | 'SUBMITTED' | 'GRADED';
}

export interface ExamRecord {
  id: string;
  title: string;
  term: string;
  className: string;
  subject: string;
  examDate: string;
  startTime: string;
  maxMarks: number;
  status: 'SCHEDULED' | 'COMPLETED' | 'PUBLISHED';
}

export interface ExamResultRecord {
  id: string;
  examId: string;
  examTitle: string;
  studentId: string;
  studentName: string;
  className: string;
  subject: string;
  marksObtained: number;
  maxMarks: number;
  grade: string;
  remarks?: string;
}

export interface TimetableEntry {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  period: number;
  timeSlot: string;
  subject: string;
  teacherName: string;
  className: string;
  room: string;
  isBreak?: boolean;
  breakLabel?: string;
}

export interface FeePaymentHistoryRecord {
  id: string;
  amount: number;
  paidDate: string;
  method: string;
  referenceNo: string;
  recordedBy: string;
}

export interface FeeCategoryRecord {
  id: string;
  name: string;
  code: string;
  description: string;
  isMandatory: boolean;
}

export interface FeeStructureRecord {
  id: string;
  academicYear: string;
  className: string;
  categoryId: string;
  categoryName: string;
  amount: number;
  frequency: 'ANNUAL' | 'TERM' | 'MONTHLY' | 'ONE_TIME';
  dueDate: string;
}

export interface FeeInvoiceRecord {
  id: string;
  invoiceNo: string;
  studentId: string;
  studentName: string;
  className: string;
  termLabel: string;
  categoryId?: string;
  categoryName?: string;
  academicYear?: string;
  amountDue: number;
  amountPaid: number;
  dueDate: string;
  paidDate?: string;
  paymentMethod?: string;
  transactionRef?: string;
  remarks?: string;
  paymentHistory?: FeePaymentHistoryRecord[];
  status: 'PAID' | 'PENDING' | 'PARTIAL' | 'OVERDUE';
}

export interface LeaveRequestRecord {
  id: string;
  requesterId: string;
  requesterName: string;
  role: UserRole;
  fromDate: string;
  toDate: string;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export interface LearningResource {
  id: string;
  title: string;
  subject: string;
  className: string;
  resourceType: 'PDF' | 'Video' | 'Worksheet' | 'Reference';
  uploadedBy: string;
  uploadedAt: string;
  url: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: 'Academic' | 'Circular' | 'Fee' | 'System' | 'Event';
  createdAt: string;
  isRead: boolean;
}

export interface ParentMessageRecord {
  id: string;
  parentId: string;
  parentName: string;
  teacherName: string;
  studentName: string;
  message: string;
  sentAt: string;
  status: 'SENT' | 'REPLIED';
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface AdminOverviewStats {
  totalStudents: number;
  totalTeachers: number;
  totalClasses: number;
  attendanceRate: number;
  pendingAdmissions: number;
  upcomingEventsCount: number;
  monthlyAttendanceTrend: { month: string; rate: number }[];
  admissionFunnel: { stage: string; count: number }[];
}
