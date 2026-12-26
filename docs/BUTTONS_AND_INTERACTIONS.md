# Buttons and Interactions Inventory

This document catalogs every interactive control across the public website based on the actual implemented code.

---

## 1. Global Header, Utility Bar & Floating Controls

| Location | Visible Label / Accessible Name | Element Type | Action / Behavior | Navigation / API / State | Keyboard Support |
|---|---|---|---|---|---|
| `src/app/layout.tsx` | `Skip to main content` | Anchor (`<a>`) | Moves focus/scroll directly to `#main-content` | Hash `#main-content` | Focusable on first `Tab` |
| `UtilityBar` | Primary phone number (`+91 9003222725`) | Anchor (`<a href="tel:...">`) | Opens device dialer | External `tel:` URI | `Enter` |
| `UtilityBar` | General email (`officeadmin.rkmcbse@gmail.com`) | Anchor (`<a href="mailto:...">`) | Opens default mail client | External `mailto:` URI | `Enter` |
| `UtilityBar` / `Footer` / `ContactPage` | `Follow us on <Platform>` (e.g., Instagram) | Anchor (`<a>`) or `<span>` | Opens `entry.url` in new tab if `isClickable && url` valid; otherwise non-clickable `span` (`aria-label="<Platform> (link not yet configured)"`) | External HTTPS URL (Instagram currently configured; others have empty `url` in JSON) | `Enter` when clickable |
| `UtilityBar` | `Admissions Enquiry` (from `utilityAdmissionCta`) | Next.js `<Link>` | Navigates to `/admissions` | `/admissions` | `Enter` |
| `HeaderClient` | School logo + `shortTitle` / `subtitle` | Next.js `<Link>` | Navigates to `/` and closes mobile drawer (`setMobileOpen(false)`) | `/` | `Enter` |
| `Navigation` | Visible menu items (`HOME`, `ABOUT US`, `ACADEMICS`, `ADMISSIONS`, `NEWS & EVENTS`, `CONTACT`, plus hidden items if enabled) | Next.js `<Link>` | Navigates to `item.path`; sets `aria-current="page"` when active; closes mobile drawer if mobile | Target route | `Enter` |
| `HeaderClient` | `Open navigation menu` / `Close navigation menu` | `<button>` (mobile/tablet `< xl`) | Toggles `mobileOpen` drawer state | Local state | `Enter` / `Space` |
| `HeaderClient` (Mobile Drawer) | `Admissions Enquiry` (from `mobileAdmissionCta`) | Next.js `<Link>` | Navigates to `/admissions` and closes mobile drawer | `/admissions` | `Enter` |
| `AnnouncementTicker` | Announcement item link (`<Title> — <Description> Details`) | `<Link>` (internal) or `<a>` (external) | Navigates to `item.link` (e.g. `/admissions`) | Internal route or new tab | `Enter` |
| `AnnouncementTicker` | `Pause announcements ticker` / `Resume announcements ticker` | Icon `<button>` | Toggles CSS `animationPlayState` between `paused` and running | Local `paused` state | `Enter` / `Space` |
| `ScrollToTopButton` | `Scroll back to top` | Floating `<button>` | Smoothly scrolls window to `top: 0` (respecting `prefers-reduced-motion`); visible when `scrollY > 420` | Window scroll | `Enter` / `Space` |

---

## 2. Homepage (`/`) Interactions

| Location | Visible Label / Accessible Name | Element Type | Action / Behavior | Navigation / API / State | Keyboard Support |
|---|---|---|---|---|---|
| `HeroBanner` | Primary CTA (`Explore Our School`) | Next.js `<Link>` | Navigates to `primaryCta.path` (`/about`) | `/about` | `Enter` |
| `HeroBanner` | Secondary CTA (`Admissions Enquiry`) | Next.js `<Link>` | Navigates to `secondaryCta.path` (`/admissions`) | `/admissions` | `Enter` |
| `HeroBanner` | `Previous background slide` / `Next background slide` / `Show slide N` | `<button>` (shown only when `slides.length > 1`) | Cycles `currentIndex` | Local `currentIndex` | `Enter` / `Space` |
| Welcome Section | `Our Heritage & Philosophy` | Next.js `<Link>` | Navigates to `/about` | `/about` | `Enter` |
| Welcome Section | `Academic Overview` | Next.js `<Link>` | Navigates to `/academics` | `/academics` | `Enter` |
| `AcademicProgramsSection` | Stage tabs (`Early Years (Pre-KG – UKG)`, `Primary (Grades 1–2)`, `Middle Primary (Grades 3–5)`) | `<button role="tab">` | Sets `activeTabId` and animates panel swap | Local `activeTabId` | `Enter` / `Space` |
| `AcademicProgramsSection` | `Explore Full CBSE Curriculum` (or `View Full Admissions Guide` on `/academics`) | Next.js `<Link>` | Navigates to `ctaPath` | `/academics` or `/admissions` | `Enter` |
| `HomePage` News Section | `All Notices & Circulars` | Next.js `<Link>` | Navigates to `/news-events` | `/news-events` | `Enter` |
| `NewsCard` | `Read Full Notice` | `<button>` | Opens notice detail dialog (`setSelectedNews(item)`) | Local modal state | `Enter` / `Space` |
| News Modal | `Close notice` / modal backdrop | `<button>` / overlay `<div>` | Closes news detail dialog (`setSelectedNews(null)`) | Local modal state | `Escape`, `Enter` |
| `EventCard` (when events visible) | `Event Details` | `<button>` | Opens event detail dialog (`setSelectedEvent(evt)`) | Local modal state | `Enter` / `Space` |
| `AdmissionsEnquiry` Banner | `View Full Admissions Guide` | Next.js `<Link>` | Navigates to `/admissions` | `/admissions` | `Enter` |
| `ParentTestimonialsCarousel` (when visible) | `Previous testimonial` / `Next testimonial` / `Show testimonial N` | `<button>` | Updates `activeIndex` | Local `activeIndex` | `Enter` / `Space` |
| Home Contact Cards | Primary phone link, Office email link, Principal email link | `<a href="tel:...">` / `<a href="mailto:...">` | Launches dialer or mail client | `tel:` / `mailto:` | `Enter` |
| Home Contact Cards | `Open Map & Enquiry Form` | Next.js `<Link>` | Navigates to `/contact` | `/contact` | `Enter` |

---

## 3. Sub-Page Interactions

### `/academics` (`src/app/academics/page.tsx`)
- **Stage Tabs (`AcademicProgramsSection`):** Switches between Early Years, Primary, and Middle Primary tabs.
- **Learning Resources Documents:** External HTTP URLs open in a new tab; anchor URLs (`#academic-calendar`, `#admission-checklist` currently in JSON) render intentionally as non-clickable text (`<span>`) so they do not trigger broken navigation.

### `/admissions` (`src/app/admissions/page.tsx`)
- **FAQ Accordion (`AdmissionsFaqClient`):** Clicking a question `<button>` toggles `openFaqId` (`aria-expanded`, `aria-controls`) to expand or collapse the answer panel.
- **`AdmissionForm`:** See Form Controls below.

### `/gallery` (`src/components/pages/GalleryClient.tsx`, when enabled)
- **All Collections / Album Cards:** `<button>` sets `selectedAlbumId` (`'ALL'` or `album.id`) with `aria-pressed`.
- **Category Pills (`All`, `Campus`, `Academics`, `Campus Life`):** `<button>` sets `selectedCategory` with `aria-pressed`.
- **Photo Cards (`GalleryGrid`):** `<button>` opens `ImageLightbox` (`setLightboxPhoto(photo)`).
- **`ImageLightbox`:** `Close image preview` (`X`), `Previous image` (`ChevronLeft`), `Next image` (`ChevronRight`) + `Escape`, `ArrowLeft`, `ArrowRight`.
- **`VideoPlayer`:** Thumbnail `<button>` (`Play video: <title>`) opens HTML5 video modal; `Close video player` (`X`), backdrop click, or `Escape` closes it.

### `/news-events` (`src/components/pages/NewsEventsClient.tsx`)
- **Tab Buttons (`Announcements & Archive`, `School Events`, `Official Circulars` — based on `isVisible`):** `<button role="tab">` switches `activeTab`, resets `category` to `'All'`, and resets `page` to `1`.
- **Category Filter (`CustomDropdown`):** Opens portal listbox with search input (`Search category...`), `Clear selection` (`X`), and option selection. Supports `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Escape`.
- **Keyword Search (`SearchBar`):** Updates `search` state on input and resets `page` to `1`; `Clear search` (`X`) clears `search`.
- **`Pagination`:** `First page`, `Previous page`, numbered page buttons (`aria-current="page"`), `Next page`, `Last page`. Disabled at boundaries.
- **News / Event Modals:** Same `Read Full Notice` / `Event Details` modal behavior with `Escape` and close button.
- **Circulars Action (`View Circular`):** Renders external link when `documentUrl` is present; otherwise renders a non-interactive `Official Circular` badge.

### `/contact` (`src/app/contact/page.tsx`)
- **Phone & Email Links:** `tel:` and `mailto:` anchors for office phone and Office Admin / Principal emails.
- **`Directions` (`campusMap.directionsLabel`):** Opens `campusMap.mapDirectionsUrl` in a new tab (`target="_blank" rel="noopener noreferrer"`).
- **`ContactForm`:** See Form Controls below.

### `/not-found` & `PublicPageGuard`
- **`Back to Home`:** Next.js `<Link href="/">`.
- **`Contact School Office`:** Next.js `<Link href="/contact">`.

---

## 4. Form Controls (`AdmissionForm` & `ContactForm`)

| Form | Control | Trigger / Behavior | Loading / Disabled / Result States |
|---|---|---|---|
| `AdmissionForm` | `Academic Stage Applying For *` (`CustomDropdown`) | Opens portal combobox with stage options from JSON; `Clear selection` resets value | Shows red border + error text on validation failure |
| `AdmissionForm` | `Submit Enquiry` (`<button type="submit">`) | Client Zod validation → `POST /api/public/admissions/enquiries` | Disabled while `isSubmitting` (`Submitting...` + spinner); on `201` shows reference number + persistence notice (if `persisted: false`); on error shows `role="alert"` banner |
| `AdmissionForm` | `Submit Another Enquiry` | Clears `submittedRecord` to display empty form | Local state reset |
| `ContactForm` | `Send Message` (`<button type="submit">`) | Client Zod validation → `POST /api/public/contact` | Disabled while `isSubmitting` (`Sending...` + spinner); on `201` shows confirmation + `Ref: ...` + persistence notice (if `persisted: false`); on error shows `role="alert"` banner |
| `ContactForm` | `Send Another Message` | Clears `submittedRecord` to display empty form | Local state reset |
