# Public Website Pages and Routes

All public routes are implemented in `src/app/` using Next.js App Router. Every page is wrapped in `PublicPageGuard` (`src/components/common/PublicPageGuard.tsx`), which reads `menu.<key>.isVisible` from `src/data/website-content.json`.

---

## 1. Route Inventory

| Page Name | Route URL | File Path | `menu` Key | Navigation Entry | SEO Source |
|---|---|---|---|---|---|
| Home | `/` | `src/app/page.tsx` | `home` | Header Logo, Nav (`HOME`) | `menu.home.seo` |
| About Us | `/about` | `src/app/about/page.tsx` | `aboutus` | Nav (`ABOUT US`), Footer Quick Links | `menu.aboutus.seo` |
| Academics | `/academics` | `src/app/academics/page.tsx` | `academic` | Nav (`ACADEMICS`), Footer Quick Links | `menu.academic.seo` |
| Admissions | `/admissions` | `src/app/admissions/page.tsx` | `admission` | Utility Bar CTA, Nav (`ADMISSIONS`), Mobile CTA, Footer Quick Links | `menu.admission.seo` |
| Facilities | `/facilities` | `src/app/facilities/page.tsx` | `facilities` | Nav (`FACILITIES`), Footer Quick Links *(currently `isVisible: false`)* | `menu.facilities.seo` |
| Campus Life | `/campus-life` | `src/app/campus-life/page.tsx` | `campus-life` | Nav (`CAMPUS LIFE`), Footer Quick Links *(currently `isVisible: false`)* | `menu['campus-life'].seo` |
| Gallery | `/gallery` | `src/app/gallery/page.tsx` | `gallery` | Nav (`GALLERY`), Footer Community *(currently `isVisible: false`)* | `menu.gallery.seo` |
| News & Events | `/news-events` | `src/app/news-events/page.tsx` | `news-events` | Nav (`NEWS & EVENTS`), Footer Community | `menu['news-events'].seo` |
| Contact Us | `/contact` | `src/app/contact/page.tsx` | `contact` | Nav (`CONTACT`), Footer Community, Home Contact CTA | `menu.contact.seo` |
| Not Found (404) | Any unknown URL | `src/app/not-found.tsx` | — | Direct invalid route | Root metadata |
| Sitemap | `/sitemap.xml` | `src/app/sitemap.ts` | All visible | Search engines | Generated from `getVisibleMenus()` |
| Robots | `/robots.txt` | `src/app/robots.ts` | — | Search engines | Allows `/`, disallows `/api/` |

---

## 2. Page Details

### Home (`/`) — `src/app/page.tsx`
- **Main Sections (all controlled by `menu.home.<section>.isVisible`):**
  1. Hero Slideshow (`HeroBanner`)
  2. Welcome Message & About Summary Card
  3. Principal's Message *(currently `isVisible: false`)*
  4. Vision & Mission
  5. Our Inspiration (3 spiritual heritage cards)
  6. Academic Programs (`AcademicProgramsSection` interactive tabs)
  7. Academic Excellence Wings *(currently `isVisible: false`)*
  8. Why Choose Us (4 numbered cards)
  9. Facilities Preview *(currently `isVisible: false`)*
  10. Student Achievements & Co-Curricular *(currently `isVisible: false`)*
  11. Latest News & Announcements (`HomeNewsSectionClient` + detail modal)
  12. Events & Celebrations *(currently `isVisible: false`)*
  13. Photo & Video Gallery Preview *(currently `isVisible: false`)*
  14. Admissions Enquiry Banner + `AdmissionForm`
  15. Parent Testimonials Carousel *(currently `isVisible: false`)*
  16. Campus Contact Cards (Address, Mobile, Email, Office Hours + map CTA)

### About Us (`/about`) — `src/app/about/page.tsx`
- **Sections:** `PageBanner`, Institutional Profile & History Card, Vision & Mission cards, Educational Philosophy & Core Values, Our Inspiration cards, Principal's Message & School Management *(currently `isVisible: false`)*.

### Academics (`/academics`) — `src/app/academics/page.tsx`
- **Sections:** `PageBanner`, Academic Philosophy + Curriculum Notice + Teaching Methodologies card, `AcademicProgramsSection` interactive stage tabs, Academic Wings *(currently `isVisible: false`)*, Exam System / Academic Calendar / Learning Resources cards.

### Admissions (`/admissions`) — `src/app/admissions/page.tsx`
- **Sections:** `PageBanner`, 4-Step Admission Procedure, Eligibility / Required Documents / Fee Info cards, Expandable FAQs (`AdmissionsFaqClient`), and `AdmissionForm`.

### Facilities (`/facilities`) — `src/app/facilities/page.tsx`
- **Sections:** `PageBanner`, Verified Facilities Grid (`ContentCard` items from `getFacilities()`). Currently hidden via `menu.facilities.isVisible: false`.

### Campus Life (`/campus-life`) — `src/app/campus-life/page.tsx`
- **Sections:** `PageBanner`, Daily Rhythm & Campus Photos, 7 Co-Curricular Pillars (`ContentCard` with CMS icons). Currently hidden via `menu['campus-life'].isVisible: false`.

### Gallery (`/gallery`) — `src/app/gallery/page.tsx`
- **Sections:** `PageBanner`, Interactive `GalleryClient` (Album filter cards, Category filter pills, `GalleryGrid` + `ImageLightbox`, `VideoPlayer` grid). Currently hidden via `menu.gallery.isVisible: false`.

### News & Events (`/news-events`) — `src/app/news-events/page.tsx`
- **Sections:** `PageBanner` *(currently `isVisible: false`)*, Interactive `NewsEventsClient` (Tab switcher for Announcements / Events / Circulars, Category `CustomDropdown`, `SearchBar`, `Pagination`, News & Event detail modals).

### Contact Us (`/contact`) — `src/app/contact/page.tsx`
- **Sections:** `PageBanner`, Campus Office Details card (with `tel:` / `mailto:` links & `DynamicSocialLinks`), Embedded Google Map + Directions link, and `ContactForm`.

---

## 3. Adding a New Public Page

1. Add a new menu entry in `src/data/website-content.json` under `"menu"` with `isVisible`, `title`, `path`, `order`, `footerGroup`, `seo`, and page content.
2. Add the key to `MenuKey` and `WebsiteMenuMap` in `src/types/websiteContent.ts`.
3. Create `src/app/<new-route>/page.tsx` exporting `generateMetadata()` (using `buildPageMetadata('<key>')`) and wrapping JSX in `<PublicPageGuard menuKey="<key>">`.
4. Navigation, Footer, and `/sitemap.xml` will pick up the new route automatically.
