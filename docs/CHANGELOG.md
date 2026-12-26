# Changelog

---

## [2.0.0] — 2026-12-17 — React + Vite to Next.js App Router Migration

### Summary
Completed migration of the public-facing school website from React + Vite (`HashRouter`) to **Next.js 15 App Router** with **TypeScript**, preserving `src/data/website-content.json` as the single source of truth.

### Added
- **App Router Pages & SEO:**
  - `src/app/layout.tsx` (Root layout, `next/font/google` variable fonts, School JSON-LD, `NavigationProgress`, Skip Link, Header, Footer, ScrollToTopButton) and `src/app/loading.tsx`
  - All 9 public routes: `/`, `/about`, `/academics`, `/admissions`, `/facilities`, `/campus-life`, `/gallery`, `/news-events`, `/contact`
  - `src/app/not-found.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`
  - `src/lib/seo.ts` for per-page `generateMetadata` from `website-content.json`
- **Server-Side Data & API Layer:**
  - `src/lib/content.ts` — centralized typed loader for `src/data/website-content.json`
  - `src/lib/validation.ts` — shared client/server Zod schemas driven by JSON form config
  - `src/lib/enquiryStorage.ts` — modular enquiry submission storage (`webhook` vs explicit `ephemeral` mode)
  - Route Handlers: `GET /api/public/content`, `GET /api/public/announcements`, `POST /api/public/admissions/enquiries`, `POST /api/public/contact`
- **UI/UX & Accessibility Enhancements:**
  - `src/components/layout/PageBanner.tsx` with breadcrumb navigation
  - `src/components/common/Reveal.tsx` (`prefers-reduced-motion` aware scroll animations)
  - `src/components/common/ScrollToTopButton.tsx`
  - Pause/Resume button on `AnnouncementTicker` and `Escape` key closing across modals
  - `AcademicProgramsSection` also integrated into `/academics`
- **Documentation:**
  - Updated `README.md` and created 15 guides in `docs/`

### Changed
- Upgraded `DynamicImage` to use `next/image` (`fill` and `intrinsic` modes) with `onError` fallback to `ImagePlaceholder`, while preserving `showing`, `isBlur`, `isImageTag`, `imageTagPosition`, and `isClickable`.
- Removed hardcoded school name fallbacks in `HeroBanner` and `SchoolEmblem`.
- Updated `.github/workflows/deploy.yml` to CI verification (`typecheck`, `lint`, `build`) since static GitHub Pages cannot run Next.js Route Handlers.

### Removed
- Vite build/router files (`vite.config.ts`, `index.html`, `react-router-dom`, `axios`, `@tanstack/react-query`, `recharts`, `dist/`).
- Legacy unused portal/auth types, mock datasets, `localStorage` CMS overrides, and `.srkm-portal` dark-theme CSS.

### Known Limitations
- Without `ENQUIRY_WEBHOOK_URL` configured, `AdmissionForm` and `ContactForm` submissions run in validated ephemeral in-memory mode (`persisted: false`) and are not permanently stored across server restarts.
- `menu.academic.curriculumAndExams.resources.documents` in `website-content.json` currently uses `#academic-calendar` and `#admission-checklist` placeholder anchors, rendered intentionally as non-clickable text until PDF URLs are added.
- Several sections/pages (`facilities`, `campus-life`, `gallery`, `principalMessage`, `testimonials`, `events`, `circulars`) are configured with `isVisible: false` in `website-content.json` and remain hidden until toggled to `true` in JSON.
