import React, { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { PublicLayout } from '@/layouts/PublicLayout';
import { PublicPageGuard } from '@/components/common/PublicPageGuard';
import { useWebsiteContent } from '@/hooks/usePublicContent';
import { HomePage } from '@/pages/public/HomePage';
import { AboutPage } from '@/pages/public/AboutPage';
import { AcademicsPage } from '@/pages/public/AcademicsPage';
import { AdmissionsPage } from '@/pages/public/AdmissionsPage';
import { FacilitiesPage } from '@/pages/public/FacilitiesPage';
import { CampusLifePage } from '@/pages/public/CampusLifePage';
import { GalleryPage } from '@/pages/public/GalleryPage';
import { NewsEventsPage } from '@/pages/public/NewsEventsPage';
import { ContactPage } from '@/pages/public/ContactPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

export const AppRouter: React.FC = () => {
  const websiteContent = useWebsiteContent();
  const { menu } = websiteContent;

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route
            path={menu.home.path}
            element={
              <PublicPageGuard menuKey="home" pageTitle={menu.home.title}>
                <HomePage />
              </PublicPageGuard>
            }
          />
          <Route
            path={menu.aboutus.path}
            element={
              <PublicPageGuard menuKey="aboutus" pageTitle={menu.aboutus.title}>
                <AboutPage />
              </PublicPageGuard>
            }
          />
          <Route
            path={menu.academic.path}
            element={
              <PublicPageGuard menuKey="academic" pageTitle={menu.academic.title}>
                <AcademicsPage />
              </PublicPageGuard>
            }
          />
          <Route
            path={menu.admission.path}
            element={
              <PublicPageGuard menuKey="admission" pageTitle={menu.admission.title}>
                <AdmissionsPage />
              </PublicPageGuard>
            }
          />
          <Route
            path={menu.facilities.path}
            element={
              <PublicPageGuard menuKey="facilities" pageTitle={menu.facilities.title}>
                <FacilitiesPage />
              </PublicPageGuard>
            }
          />
          <Route
            path={menu['campus-life'].path}
            element={
              <PublicPageGuard menuKey="campus-life" pageTitle={menu['campus-life'].title}>
                <CampusLifePage />
              </PublicPageGuard>
            }
          />
          <Route
            path={menu.gallery.path}
            element={
              <PublicPageGuard menuKey="gallery" pageTitle={menu.gallery.title}>
                <GalleryPage />
              </PublicPageGuard>
            }
          />
          <Route
            path={menu['news-events'].path}
            element={
              <PublicPageGuard menuKey="news-events" pageTitle={menu['news-events'].title}>
                <NewsEventsPage />
              </PublicPageGuard>
            }
          />
          <Route
            path={menu.contact.path}
            element={
              <PublicPageGuard menuKey="contact" pageTitle={menu.contact.title}>
                <ContactPage />
              </PublicPageGuard>
            }
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};
