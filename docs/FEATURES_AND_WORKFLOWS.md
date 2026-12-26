# Features and Workflows

---

## 1. JSON-Driven Website Rendering & Visibility

1. **What it does:** Every menu link, page, section, and card reads its text, ordering, and `isVisible` flags from `src/data/website-content.json`.
2. **Components & Modules:** `src/lib/content.ts`, `PublicPageGuard`, `Header`, `Footer`, and all route `page.tsx` files.
3. **Workflow:**
   - `getVisibleMenus()` sorts `menu` entries by `order` and filters via `isMenuVisible()`.
   - When a page has `isVisible: false`, it disappears from `Navigation`, `Footer`, and `/sitemap.xml`, and direct visits render `PublicPageGuard`'s unavailable notice.

---

## 2. Announcement Ticker

```mermaid
flowchart LR
    JSON["menu.home.announcements"] --> ServerCheck["Header checks isVisible & items"]
    ServerCheck --> Ticker["AnnouncementTicker (Client)"]
    Ticker -->|"Every 60s"| Filter["isAnnouncementCurrentlyActive(item, now)"]
    Filter -->|"status=published & is_active=true & within dates"| Marquee["Animated Marquee + Pause/Play Button"]
    Filter -->|"0 active items"| Hidden["Renders null"]
```

- Accessed in the sticky header on every page (`src/components/layout/AnnouncementTicker.tsx`).
- Users can pause/resume via hover, keyboard focus, or the Pause/Play icon button.

---

## 3. Image Display & Overlay Workflow

- Handled uniformly by `DynamicImage` (`src/components/common/DynamicImage.tsx`).
- Supports `showing`, `isBlur`, `isImageTag`, `imageTagText`, `imageTagPosition`, and `isClickable` across hero slides, academic program tabs, campus life, facilities, gallery, events, and testimonials.
- See [Image Configuration Guide](IMAGE_CONFIGURATION_GUIDE.md) for full details.

---

## 4. Academic Programs Interactive Stage Tabs

- Rendered on `/` (`HomePage`) and `/academics` (`AcademicsPage`) via `AcademicProgramsSection`.
- Clicking a stage tab updates `activeTabId`, animates the panel transition via Framer Motion (skipped when `prefers-reduced-motion` is enabled), and renders stage badges, learning features (`renderCmsIcon`), activities, and `DynamicImage` photographs.

---

## 5. Gallery & Lightbox Workflow

- Implemented in `GalleryClient`, `GalleryGrid`, `ImageLightbox`, and `VideoPlayer`.
- Users can filter photos by **Album** and/or **Category**, open any photo in a keyboard-navigable lightbox (`Escape`, `ArrowLeft`, `ArrowRight`), and play campus videos inside an accessible modal.

---

## 6. News, Events & Circulars Workflow

- Implemented in `NewsEventsClient` (`src/components/pages/NewsEventsClient.tsx`).
- Supports tab switching (`Announcements`, `Events`, `Circulars`), category filtering (`CustomDropdown`), keyword search (`SearchBar`), client-side pagination (`Pagination`, 6 items per page), and modal readers for full articles and event details.

---

## 7. Admissions & Contact Enquiry Submission Workflow

```mermaid
sequenceDiagram
    participant User
    participant Form as AdmissionForm / ContactForm
    participant API as Next.js Route Handler
    participant Val as src/lib/validation.ts
    participant Store as src/lib/enquiryStorage.ts

    User->>Form: Fill fields & click Submit
    Form->>Form: Client Zod validation (from JSON rules)
    alt Client validation fails
        Form-->>User: Inline field error messages
    else Valid
        Form->>API: POST /api/public/admissions/enquiries (or /contact)
        API->>Val: Server-side Zod safeParse
        alt Invalid JSON or schema error (400 / 422)
            API-->>Form: { success: false, error, fieldErrors }
            Form-->>User: Display error alert
        else Valid
            API->>Store: saveAdmissionEnquiry / saveContactEnquiry
            Store-->>API: Record + referenceNumber + persisted flag
            API-->>Form: 201 Created { success: true, data }
            Form-->>User: Confirmation + Reference No + Persistence Notice
        end
    end
```
