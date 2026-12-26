# Project Architecture

## 1. High-Level Overview

The application is built on **Next.js 15 App Router** using a **Server-First architecture**:

- **Server Components** render pages, layouts, headers, footers, SEO metadata, and static sections directly from `src/data/website-content.json` via `src/lib/content.ts`.
- **Client Components** (`'use client'`) are isolated strictly to interactive UI islands (navigation active state, mobile menu drawer, hero slideshow, announcement ticker, academic stage tabs, testimonials carousel, gallery filters/lightbox, video modal, news/events search/pagination/modals, FAQ accordion, scroll reveals, and enquiry forms).
- **Route Handlers** (`src/app/api/public/**`) provide server-side JSON endpoints and Zod-validated form submission handling without requiring a separate backend server.

```mermaid
flowchart TD
    JSON["src/data/website-content.json\n(Single Source of Truth)"] --> ContentLib["src/lib/content.ts\n(Typed Data Access)"]
    ContentLib --> Layout["src/app/layout.tsx\n(Root Layout + JSON-LD)"]
    ContentLib --> Pages["src/app/**/page.tsx\n(Server Component Pages)"]
    ContentLib --> SEO["src/lib/seo.ts\nsitemap.ts / robots.ts"]
    ContentLib --> GetAPI["GET /api/public/content\nGET /api/public/announcements"]
    Pages --> ClientIslands["Interactive Client Islands\n(Forms, Tabs, Lightbox, Filters)"]
    ClientIslands -->|"POST JSON"| PostAPI["POST /api/public/admissions/enquiries\nPOST /api/public/contact"]
    PostAPI --> Validation["src/lib/validation.ts\n(Zod Schemas from JSON config)"]
    Validation --> Storage["src/lib/enquiryStorage.ts"]
    Storage -->|"ENQUIRY_WEBHOOK_URL set"| Webhook["External Storage Webhook"]
    Storage -->|"Unset"| Ephemeral["Ephemeral In-Memory Mode\n(persisted: false)"]
```

---

## 2. Server vs. Client Component Boundaries

| Layer | Rendering Mode | Responsibility |
|---|---|---|
| `src/app/layout.tsx` | Server Component | Loads Google Fonts (`next/font/google`), global metadata, School JSON-LD schema, `Header`, `Footer`, `ScrollToTopButton`. |
| `src/app/**/page.tsx` | Server Component | Reads page data via `getWebsiteContent()`, enforces `PublicPageGuard`, generates per-page `Metadata` via `buildPageMetadata()`. |
| `Header`, `UtilityBar`, `Footer`, `PageBanner` | Server Components | Render branding, links, contact info, and footer columns from `src/lib/content.ts`. |
| `HeaderClient`, `Navigation`, `AnnouncementTicker` | Client Components | Manage mobile drawer open/close, active route highlight (`usePathname`), and ticker pause/play + live date filtering. |
| `DynamicImage` | Client Component | Implements `showing`, `isBlur`, `isImageTag`, `imageTagPosition`, `isClickable`, `next/image` optimization, and error fallback to `ImagePlaceholder`. |
| `AdmissionForm`, `ContactForm` | Client Components | Client-side Zod validation + `fetch` to Route Handlers + explicit persistence status feedback. |
| `GalleryClient`, `NewsEventsClient`, `AdmissionsFaqClient` | Client Components | Tab switching, filtering, search, pagination, modals, and accordion state. |

---

## 3. Data & Request Flow

1. **Public Page Load:**
   `Browser Request` → `Next.js App Router Page (Server)` → `getWebsiteContent()` reads `src/data/website-content.json` → `PublicPageGuard` verifies `menu[key].isVisible` → HTML + minimal client island props streamed to browser.
2. **Form Submission:**
   `User Submits Form` → `React Hook Form + Zod (client)` → `fetch('/api/public/...')` → `create*Schema(formConfig).safeParse()` (server) → `save*Enquiry()` (`enquiryStorage.ts`) → JSON response (`201` with `referenceNumber` & `persisted` flag, or `422` field errors).
3. **SEO & Discovery:**
   `src/lib/seo.ts` generates `<title>`, `<meta name="description">`, `<meta name="keywords">`, canonical URLs, Open Graph, and Twitter tags per route from `menu[key].seo`. `src/app/sitemap.ts` outputs only menus where `isMenuVisible(key)` is `true`.

---

## 4. Key Architectural Decisions

- **No `localStorage` CMS Overrides:** The prior Vite prototype stored simulated admin edits in `localStorage`. In this Next.js public-only application, `src/data/website-content.json` is the authoritative source of truth rendered on the server.
- **No Admin/Auth Code:** Legacy portal routes, mock user datasets, `axios`, `react-router-dom`, `@tanstack/react-query`, and `recharts` were removed to keep bundle sizes small and strictly enforce the public-website-only scope.
- **Transparent Form Persistence:** Without `ENQUIRY_WEBHOOK_URL`, `src/lib/enquiryStorage.ts` sets `persisted: false` and displays `persistenceNotice` rather than falsely claiming permanent database storage.
