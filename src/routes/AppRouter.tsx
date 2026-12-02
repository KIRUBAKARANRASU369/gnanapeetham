import React, { useEffect } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { PublicLayout } from '@/layouts/PublicLayout';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { ProtectedRoute } from '@/routes/ProtectedRoute';
import { ADMIN_ROLES, LEADERSHIP_ROLES } from '@/utils/rbac';

// Public Pages
import { HomePage } from '@/pages/public/HomePage';
import { AboutPage } from '@/pages/public/AboutPage';
import { AcademicsPage } from '@/pages/public/AcademicsPage';
import { AdmissionsPage } from '@/pages/public/AdmissionsPage';
import { FacilitiesPage } from '@/pages/public/FacilitiesPage';
import { CampusLifePage } from '@/pages/public/CampusLifePage';
import { GalleryPage } from '@/pages/public/GalleryPage';
import { NewsEventsPage } from '@/pages/public/NewsEventsPage';
import { ContactPage } from '@/pages/public/ContactPage';

// Auth Pages
import { LoginPage } from '@/pages/auth/LoginPage';
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '@/pages/auth/ResetPasswordPage';
import { UnauthorizedPage } from '@/pages/auth/UnauthorizedPage';

// Admin & Principal Pages
import { ADMIN_NAV_ITEMS, PRINCIPAL_NAV_ITEMS } from '@/pages/admin/AdminNav';
import { AdminOverviewPage } from '@/pages/admin/AdminOverviewPage';
import { AdminPeoplePage } from '@/pages/admin/AdminPeoplePage';
import { AdminAcademicsPage } from '@/pages/admin/AdminAcademicsPage';
import { AdminOperationsPage } from '@/pages/admin/AdminOperationsPage';
import { AdminCmsPage } from '@/pages/admin/AdminCmsPage';
import { PrincipalOverviewPage } from '@/pages/principal/PrincipalOverviewPage';

// Teacher Pages
import {
  TEACHER_NAV_ITEMS,
  TeacherAttendancePage,
  TeacherClassesPage,
  TeacherHomeworkPage,
  TeacherLeavePage,
  TeacherMarksPage,
  TeacherOverviewPage,
  TeacherPerformancePage,
  TeacherTimetablePage,
} from '@/pages/teacher/TeacherPortalPages';

// Student Pages
import {
  STUDENT_NAV_ITEMS,
  StudentAttendancePage,
  StudentEventsPage,
  StudentHomeworkPage,
  StudentOverviewPage,
  StudentResourcesPage,
  StudentResultsPage,
  StudentTimetablePage,
} from '@/pages/student/StudentPortalPages';

// Parent Pages
import {
  PARENT_NAV_ITEMS,
  ParentAcademicsPage,
  ParentAttendancePage,
  ParentCommunicationPage,
  ParentFeesPage,
  ParentHomeworkPage,
  ParentOverviewPage,
} from '@/pages/parent/ParentPortalPages';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

const AdminPortalShell: React.FC = () => (
  <DashboardLayout portalTitle="School Administration" navItems={ADMIN_NAV_ITEMS}>
    <Outlet />
  </DashboardLayout>
);

const PrincipalPortalShell: React.FC = () => (
  <DashboardLayout portalTitle="Principal’s Portal" navItems={PRINCIPAL_NAV_ITEMS}>
    <Outlet />
  </DashboardLayout>
);

const TeacherPortalShell: React.FC = () => (
  <DashboardLayout portalTitle="Faculty Portal" navItems={TEACHER_NAV_ITEMS}>
    <Outlet />
  </DashboardLayout>
);

const StudentPortalShell: React.FC = () => (
  <DashboardLayout portalTitle="Student Portal" navItems={STUDENT_NAV_ITEMS}>
    <Outlet />
  </DashboardLayout>
);

const ParentPortalShell: React.FC = () => (
  <DashboardLayout portalTitle="Parent Portal" navItems={PARENT_NAV_ITEMS}>
    <Outlet />
  </DashboardLayout>
);

export const AppRouter: React.FC = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public Website & Auth Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/academics" element={<AcademicsPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/facilities" element={<FacilitiesPage />} />
          <Route path="/campus-life" element={<CampusLifePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/news-events" element={<NewsEventsPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
        </Route>

        {/* Admin Dashboard (Super Admin & School Admin) */}
        <Route element={<ProtectedRoute allowedRoles={ADMIN_ROLES} />}>
          <Route path="/admin" element={<AdminPortalShell />}>
            <Route index element={<AdminOverviewPage />} />
            <Route path="students" element={<AdminPeoplePage section="students" />} />
            <Route path="teachers" element={<AdminPeoplePage section="teachers" />} />
            <Route path="parents" element={<AdminPeoplePage section="parents" />} />
            <Route path="users" element={<AdminPeoplePage section="users" />} />
            <Route path="academics" element={<AdminAcademicsPage defaultTab="classes" />} />
            <Route path="attendance" element={<AdminAcademicsPage defaultTab="attendance" />} />
            <Route path="exams" element={<AdminAcademicsPage defaultTab="exams" />} />
            <Route path="admissions" element={<AdminOperationsPage section="admissions" />} />
            <Route path="fees" element={<AdminOperationsPage section="fees" />} />
            <Route path="reports" element={<AdminOperationsPage section="reports" />} />
            <Route path="settings" element={<AdminOperationsPage section="settings" />} />
            <Route path="cms" element={<AdminCmsPage defaultTab="home" />} />
            <Route path="announcements" element={<AdminCmsPage defaultTab="announcements" />} />
            <Route path="gallery" element={<AdminCmsPage defaultTab="gallery" />} />
            <Route path="news-events" element={<AdminCmsPage defaultTab="news-events" />} />
            <Route path="circulars" element={<AdminCmsPage defaultTab="circulars" />} />
          </Route>
        </Route>

        {/* Principal Dashboard */}
        <Route element={<ProtectedRoute allowedRoles={LEADERSHIP_ROLES} />}>
          <Route path="/principal" element={<PrincipalPortalShell />}>
            <Route index element={<PrincipalOverviewPage />} />
            <Route path="students" element={<AdminPeoplePage section="students" />} />
            <Route path="teachers" element={<AdminPeoplePage section="teachers" />} />
            <Route path="academics" element={<AdminAcademicsPage defaultTab="classes" />} />
            <Route path="admissions" element={<AdminOperationsPage section="admissions" />} />
            <Route path="circulars" element={<AdminCmsPage defaultTab="circulars" />} />
            <Route path="reports" element={<AdminOperationsPage section="reports" />} />
          </Route>
        </Route>

        {/* Teacher Dashboard */}
        <Route element={<ProtectedRoute allowedRoles={['TEACHER']} />}>
          <Route path="/teacher" element={<TeacherPortalShell />}>
            <Route index element={<TeacherOverviewPage />} />
            <Route path="classes" element={<TeacherClassesPage />} />
            <Route path="attendance" element={<TeacherAttendancePage />} />
            <Route path="homework" element={<TeacherHomeworkPage />} />
            <Route path="marks" element={<TeacherMarksPage />} />
            <Route path="timetable" element={<TeacherTimetablePage />} />
            <Route path="performance" element={<TeacherPerformancePage />} />
            <Route path="leave" element={<TeacherLeavePage />} />
          </Route>
        </Route>

        {/* Student Dashboard */}
        <Route element={<ProtectedRoute allowedRoles={['STUDENT']} />}>
          <Route path="/student" element={<StudentPortalShell />}>
            <Route index element={<StudentOverviewPage />} />
            <Route path="timetable" element={<StudentTimetablePage />} />
            <Route path="attendance" element={<StudentAttendancePage />} />
            <Route path="homework" element={<StudentHomeworkPage />} />
            <Route path="results" element={<StudentResultsPage />} />
            <Route path="resources" element={<StudentResourcesPage />} />
            <Route path="events" element={<StudentEventsPage />} />
          </Route>
        </Route>

        {/* Parent Dashboard */}
        <Route element={<ProtectedRoute allowedRoles={['PARENT']} />}>
          <Route path="/parent" element={<ParentPortalShell />}>
            <Route index element={<ParentOverviewPage />} />
            <Route path="attendance" element={<ParentAttendancePage />} />
            <Route path="academics" element={<ParentAcademicsPage />} />
            <Route path="homework" element={<ParentHomeworkPage />} />
            <Route path="fees" element={<ParentFeesPage />} />
            <Route path="communication" element={<ParentCommunicationPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};
