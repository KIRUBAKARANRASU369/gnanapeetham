import type {
  AcademicWing,
  AdmissionEnquiryRecord,
  AnnouncementItem,
  AttendanceRecord,
  AuthUser,
  CircularItem,
  ClassSectionRecord,
  CmsHomeContent,
  ContactEnquiryRecord,
  EventItem,
  ExamRecord,
  ExamResultRecord,
  FacilityItem,
  FeeInvoiceRecord,
  GalleryAlbum,
  GalleryPhoto,
  GalleryVideo,
  HomeworkRecord,
  LearningResource,
  LeaveRequestRecord,
  NewsItem,
  NotificationItem,
  ParentMessageRecord,
  ParentRecord,
  StudentRecord,
  SubjectRecord,
  TeacherRecord,
  TimetableEntry,
} from '@/types';
import {
  MOCK_USERS,
  mockAcademicWings,
  mockAdmissionEnquiries,
  mockAlbums,
  mockAnnouncements,
  mockAttendance,
  mockCirculars,
  mockClasses,
  mockCmsHomeContent,
  mockContactEnquiries,
  mockEvents,
  mockExamResults,
  mockExams,
  mockFacilities,
  mockFees,
  mockHomework,
  mockLearningResources,
  mockLeaveRequests,
  mockNews,
  mockNotifications,
  mockParents,
  mockPhotos,
  mockStudents,
  mockSubjects,
  mockTeachers,
  mockTimetable,
  mockVideos,
} from './mockData';

const STORE_KEY = 'srkm_dev_store_v5';

export interface MockDb {
  users: (AuthUser & { password: string })[];
  cmsHome: CmsHomeContent;
  academicWings: AcademicWing[];
  facilities: FacilityItem[];
  announcements: AnnouncementItem[];
  news: NewsItem[];
  events: EventItem[];
  circulars: CircularItem[];
  albums: GalleryAlbum[];
  photos: GalleryPhoto[];
  videos: GalleryVideo[];
  admissionEnquiries: AdmissionEnquiryRecord[];
  contactEnquiries: ContactEnquiryRecord[];
  students: StudentRecord[];
  teachers: TeacherRecord[];
  parents: ParentRecord[];
  classes: ClassSectionRecord[];
  subjects: SubjectRecord[];
  attendance: AttendanceRecord[];
  homework: HomeworkRecord[];
  exams: ExamRecord[];
  examResults: ExamResultRecord[];
  timetable: TimetableEntry[];
  fees: FeeInvoiceRecord[];
  leaveRequests: LeaveRequestRecord[];
  learningResources: LearningResource[];
  notifications: NotificationItem[];
  parentMessages: ParentMessageRecord[];
}

function createInitialDb(): MockDb {
  return {
    users: structuredClone(MOCK_USERS),
    cmsHome: structuredClone(mockCmsHomeContent),
    academicWings: structuredClone(mockAcademicWings),
    facilities: structuredClone(mockFacilities),
    announcements: structuredClone(mockAnnouncements),
    news: structuredClone(mockNews),
    events: structuredClone(mockEvents),
    circulars: structuredClone(mockCirculars),
    albums: structuredClone(mockAlbums),
    photos: structuredClone(mockPhotos),
    videos: structuredClone(mockVideos),
    admissionEnquiries: structuredClone(mockAdmissionEnquiries),
    contactEnquiries: structuredClone(mockContactEnquiries),
    students: structuredClone(mockStudents),
    teachers: structuredClone(mockTeachers),
    parents: structuredClone(mockParents),
    classes: structuredClone(mockClasses),
    subjects: structuredClone(mockSubjects),
    attendance: structuredClone(mockAttendance),
    homework: structuredClone(mockHomework),
    exams: structuredClone(mockExams),
    examResults: structuredClone(mockExamResults),
    timetable: structuredClone(mockTimetable),
    fees: structuredClone(mockFees),
    leaveRequests: structuredClone(mockLeaveRequests),
    learningResources: structuredClone(mockLearningResources),
    notifications: structuredClone(mockNotifications),
    parentMessages: [],
  };
}

let cachedDb: MockDb | null = null;

export function getMockDb(): MockDb {
  if (cachedDb) return cachedDb;
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      cachedDb = JSON.parse(raw) as MockDb;
      if (!cachedDb.cmsHome.hero.slides || cachedDb.cmsHome.hero.slides.length === 0) {
        cachedDb.cmsHome.hero.slides = structuredClone(mockCmsHomeContent.hero.slides);
      }
      cachedDb.cmsHome.inspirations = cachedDb.cmsHome.inspirations.map((fig) => {
        if (fig.imageUrl) return fig;
        const defaultFig = mockCmsHomeContent.inspirations.find((d) => d.id === fig.id);
        return defaultFig?.imageUrl ? { ...fig, imageUrl: defaultFig.imageUrl } : fig;
      });
      if (!cachedDb.announcements) {
        cachedDb.announcements = structuredClone(mockAnnouncements);
      }
      if (!cachedDb.cmsHome.contact.socialLinks) {
        cachedDb.cmsHome.contact.socialLinks = structuredClone(
          mockCmsHomeContent.contact.socialLinks
        );
      }
      const seededFlagKey = 'srkm_testimonials_seeded_v1';
      if (
        !localStorage.getItem(seededFlagKey) &&
        (!cachedDb.cmsHome.testimonials || cachedDb.cmsHome.testimonials.length === 0)
      ) {
        cachedDb.cmsHome.testimonials = structuredClone(mockCmsHomeContent.testimonials);
        localStorage.setItem(seededFlagKey, 'true');
        persistMockDb();
      }
      return cachedDb;
    }
  } catch {
    // Fall back to fresh defaults if storage is corrupted
  }
  cachedDb = createInitialDb();
  persistMockDb();
  return cachedDb;
}

export function persistMockDb(): void {
  if (!cachedDb) return;
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(cachedDb));
  } catch {
    // Ignore storage quota issues for large data-URL uploads
  }
}

export function resetMockDb(): MockDb {
  cachedDb = createInitialDb();
  persistMockDb();
  return cachedDb;
}
