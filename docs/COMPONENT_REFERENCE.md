# Component Reference

This reference covers every reusable component in `src/components/`, including its rendering mode (Server vs. Client), props, and dependencies.

---

## 1. Layout Components (`src/components/layout/`)

### `Header` (`src/components/layout/Header.tsx`)
- **Type:** Server Component
- **Purpose:** Top sticky site header containing `UtilityBar`, branding/navigation (`HeaderClient`), and `AnnouncementTicker`.
- **Data:** Reads `branding`, `visibleMenus`, `tickerConfig`, and `activeAnnouncements` via `src/lib/content.ts`.

### `HeaderClient` (`src/components/layout/HeaderClient.tsx`)
- **Type:** Client Component (`'use client'`)
- **Purpose:** Renders logo/brand link, desktop `Navigation`, mobile hamburger toggle button, `tickerSlot`, and collapsible mobile navigation drawer with optional mobile Admissions CTA.
- **Props:** `brandingVisible`, `schoolName`, `shortTitle`, `subtitle`, `logoUrl`, `menuItems`, `mobileCta`, `showMobileCta`, `tickerSlot`.

### `UtilityBar` (`src/components/layout/UtilityBar.tsx`)
- **Type:** Server Component
- **Purpose:** Top navy bar showing primary phone (`tel:`), general email (`mailto:`), `DynamicSocialLinks` (`variant="compact"`), and Admissions CTA link.

### `Navigation` (`src/components/layout/Navigation.tsx`)
- **Type:** Client Component (`'use client'`)
- **Purpose:** Renders primary horizontal navigation (`mobile={false}`) or stacked mobile drawer links (`mobile={true}`), highlighting the active route via `usePathname()`.
- **Props:** `items: NavMenuItem[]`, `mobile?: boolean`, `onNavigate?: () => void`.

### `AnnouncementTicker` (`src/components/layout/AnnouncementTicker.tsx`)
- **Type:** Client Component (`'use client'`)
- **Purpose:** Displays active announcements in a continuous horizontal marquee with hover/focus pause, manual Pause/Resume button, and 60-second client-side date re-evaluation.
- **Props:** `items: AnnouncementItem[]`, `badgeLabel: string`, `mobileBadgeLabel: string`, `isVisible: boolean`.

### `HeroBanner` (`src/components/layout/HeroBanner.tsx`)
- **Type:** Client Component (`'use client'`)
- **Purpose:** Full-width hero section with crossfading background slides (`slides[]` or `imageUrl`), badge, headline, subheading, primary/secondary CTA links, and prev/next/dot controls when `slides.length > 1`.
- **Props:** `config: HomeMenuConfig['hero']`, `schoolName: string`.

### `PageBanner` (`src/components/layout/PageBanner.tsx`)
- **Type:** Server Component
- **Purpose:** Consistent dark-navy page header banner with Home breadcrumb, eyebrow, `<h1>` title, gold divider, and subtitle.
- **Props:** `eyebrow`, `title`, `subtitle`, `breadcrumbCurrent?`.

### `NavigationProgress` (`src/components/layout/NavigationProgress.tsx`)
- **Type:** Client Component (`'use client'`)
- **Purpose:** Displays a thin royal-gold top progress bar immediately when clicking internal links until `usePathname()` updates to the new route.

### `Footer` (`src/components/layout/Footer.tsx`)
- **Type:** Server Component
- **Purpose:** Four-column institutional footer with `SchoolEmblem`, `footerQuote`, `affiliationLabel`, `DynamicSocialLinks`, Quick Links (`footerGroup: "quick"`), Community Links (`footerGroup: "community"`), Campus Office address/phones/emails/hours, and dynamic copyright bar.

---

## 2. Media & Image Components (`src/components/common/`)

### `DynamicImage` (`src/components/common/DynamicImage.tsx`)
- **Type:** Client Component (`'use client'`)
- **Purpose:** Central image renderer supporting JSON-driven `showing`, `isBlur`, `isImageTag`, `imageTagPosition`, `isClickable`, `link`, `next/image` optimization, and automatic fallback to `ImagePlaceholder` on error or `showing: false`.
- **Props:** `image`, `fallbackAlt`, `containerClassName`, `imgClassName`, `placeholderClassName`, `placeholderIconClassName`, `overlayClassName`, `loading` (`'lazy' | 'eager'`), `sizes`, `mode` (`'fill' | 'intrinsic'`), `children`.

### `ImagePlaceholder` (`src/components/common/ImagePlaceholder.tsx`)
- **Type:** Server Component
- **Purpose:** Accessible placeholder (`role="img"`) with Lucide `ImageIcon` displayed when `showing: false` or image loading fails.

### `ImageOverlayTag` (`src/components/common/ImageOverlayTag.tsx`)
- **Type:** Server Component
- **Purpose:** Positioned badge overlay (`top` | `center` | `bottom`) displayed when `isImageTag: true` and `imageTagText` is non-empty.

### `SchoolEmblem` (`src/components/common/SchoolEmblem.tsx`)
- **Type:** Server Component (wraps `DynamicImage`)
- **Purpose:** Renders the school emblem from `branding.logoUrl` with optional dark-background ring styling (`onDark`).

### `GalleryGrid` (`src/components/common/GalleryGrid.tsx`)
- **Type:** Client Component (`'use client'`)
- **Purpose:** Responsive 3-column photo grid triggering `onPhotoClick(photo)` for lightbox preview while preserving `ImageConfig` click links if configured.

### `ImageLightbox` (`src/components/common/ImageLightbox.tsx`)
- **Type:** Client Component (`'use client'`)
- **Purpose:** Full-screen modal dialog (`role="dialog"`, `aria-modal="true"`) with `Escape`, `ArrowLeft`, `ArrowRight` keyboard support and `DynamicImage` in `mode="intrinsic"`.

### `VideoPlayer` (`src/components/common/VideoPlayer.tsx`)
- **Type:** Client Component (`'use client'`)
- **Purpose:** Video card with `DynamicImage` thumbnail, play overlay, duration badge, and HTML5 `<video controls autoPlay>` modal player (closes via `Escape`, backdrop click, or close button).

---

## 3. Shared UI & Interactive Components

- **`SectionHeading`** (`src/components/common/SectionHeading.tsx` — Server): Eyebrow, `<h2>`, diamond-accent gold rule, optional subtitle (`align`: `'left' | 'center'`, `light`: `boolean`).
- **`ContentCard`** (`src/components/common/ContentCard.tsx` — Server): Flexible card for wings, facilities, and campus life pillars.
- **`NewsCard`** (`src/components/common/NewsCard.tsx` — Client): News summary card with category badge, pin indicator, formatted date, and "Read Full Notice" action.
- **`EventCard`** (`src/components/common/EventCard.tsx` — Client): Event summary card with optional `DynamicImage`, date/time/venue metadata, and "Event Details" action.
- **`DynamicSocialLinks`** (`src/components/common/DynamicSocialLinks.tsx` — Server): Renders visible social platforms (`facebook`, `instagram`, `youtube`, `linkedin`, `whatsapp`, `x`) as clickable `<a>` links when valid or non-clickable `<span>` badges when URL is empty.
- **`CustomDropdown` / `MultiSelectDropdown` / `ActionDropdown`** (`src/components/common/CustomDropdown.tsx` — Client): Portal-positioned accessible combobox/listbox with search, keyboard navigation, and clear button.
- **`SearchBar`** (`src/components/common/SearchBar.tsx` — Client): Search input with `role="searchbox"` and clear button.
- **`Pagination`** (`src/components/common/Pagination.tsx` — Client): First/Prev/Page/Next/Last pagination controls with optional rows-per-page dropdown.
- **`PublicPageGuard`** (`src/components/common/PublicPageGuard.tsx` — Server): Checks `isMenuVisible(menuKey)` and shows a clean unavailability message if a page is hidden in JSON.
- **`Reveal`** (`src/components/common/Reveal.tsx` — Client): Lightweight `IntersectionObserver` + CSS transition scroll-reveal wrapper respecting `prefers-reduced-motion`.
- **`ScrollToTopButton`** (`src/components/common/ScrollToTopButton.tsx` — Client): Floating button shown after scrolling `420px` that smoothly returns to page top.

---

## 4. Home, Page Islands & Forms

- **`AcademicProgramsSection`** (`src/components/home/AcademicProgramsSection.tsx` — Client): Interactive stage tabs (`Early Years`, `Primary`, `Middle Primary`) with features, activities, and `DynamicImage` photos.
- **`ParentTestimonialsCarousel`** (`src/components/home/ParentTestimonialsCarousel.tsx` — Client): Auto-advancing accessible testimonial slider with prev/next/dot controls and empty-state fallback.
- **`HomeNewsSectionClient` / `HomeEventsSectionClient` / `HomeGallerySectionClient`** (`src/components/home/` — Client): Modal and lightbox wrappers for homepage previews.
- **`AdmissionsFaqClient`** (`src/components/pages/AdmissionsFaqClient.tsx` — Client): Accessible FAQ accordion (`aria-expanded`, `aria-controls`).
- **`GalleryClient`** (`src/components/pages/GalleryClient.tsx` — Client): Album selection cards, category filter pills, photo grid, video grid, and lightbox state.
- **`NewsEventsClient`** (`src/components/pages/NewsEventsClient.tsx` — Client): Tab switcher (`Announcements`, `Events`, `Circulars`), category dropdown, search, pagination, and detail modals.
- **`AdmissionForm`** (`src/components/forms/AdmissionForm.tsx` — Client): Admission enquiry form using `CustomDropdown`, Zod validation, and `POST /api/public/admissions/enquiries`.
- **`ContactForm`** (`src/components/forms/ContactForm.tsx` — Client): Contact enquiry form using Zod validation and `POST /api/public/contact`.
