# Website Content Guide (`website-content.json`)

All public school identity, navigation labels, visibility switches, SEO metadata, section copy, image configuration, and form labels live in **`src/data/website-content.json`**.

Changes saved in `src/data/website-content.json` automatically update the rendered website without editing React components.

---

## 1. Root Structure

The JSON file has a single root object `"menu"` containing 9 page/menu keys (`MenuKey` in `src/types/websiteContent.ts`):

| Menu Key | Default `path` | `order` | Current `isVisible` | Responsibility |
|---|---|---|---|---|
| `home` | `/` | `1` | `true` | Global branding, social links, ticker announcements, homepage sections, testimonials |
| `aboutus` | `/about` | `2` | `true` | Institutional profile, history, vision/mission titles, core values, governance |
| `academic` | `/academics` | `3` | `true` | Academic philosophy, NEP stage programs, academic wings, exams/calendar/resources |
| `admission` | `/admissions` | `4` | `true` | Admission steps, eligibility, documents, fee info, FAQs, admission enquiry form copy |
| `facilities` | `/facilities` | `5` | `false` | Campus facilities grid and `facilityItems` (shared with homepage preview) |
| `campus-life` | `/campus-life` | `6` | `false` | Daily rhythm copy/photos and 7 co-curricular `pillars` |
| `gallery` | `/gallery` | `7` | `false` | Gallery categories, `albums`, `photos`, and `videos` (shared with homepage preview) |
| `news-events` | `/news-events` | `8` | `true` | News `announcements.items`, `events.items`, and `circulars.items` |
| `contact` | `/contact` | `9` | `true` | School address, phones, emails, office hours, Google Map URLs, contact form copy |

---

## 2. Common Menu Properties

Every top-level entry under `menu.<key>` shares these properties (`MenuBaseConfig`):

```json
{
  "isVisible": true,
  "title": "ABOUT US",
  "path": "/about",
  "order": 2,
  "footerGroup": "quick",
  "footerLabel": "About the Institution",
  "seo": {
    "title": "About Us | ...",
    "description": "...",
    "keywords": "..."
  }
}
```

- **`isVisible`**: When `false`, hides the link from `Navigation` and `Footer`, excludes it from `/sitemap.xml`, and causes `PublicPageGuard` to display a "Page Currently Unavailable" notice if visited directly.
- **`order`**: Controls left-to-right display order in desktop and mobile navigation (`getOrderedMenus()`).
- **`footerGroup`**: `"quick"` places the link under Footer Quick Links; `"community"` places it under Footer Community. Omit on `home` if it should not repeat in footer link columns.
- **`footerLabel`**: Optional override label shown in the footer (falls back to `title`).
- **`seo`**: Used by `buildPageMetadata(menuKey)` in `src/lib/seo.ts` to populate `<title>`, `<meta name="description">`, `<meta name="keywords">`, Open Graph, and Twitter tags.

---

## 3. Shared Branding & Contact (`menu.home.branding` & `menu.contact.contactDetails`)

- **`menu.home.branding`**:
  - `schoolName`, `shortTitle`, `subtitle`, `motto`, `academicYear`, `affiliationLabel`
  - `logoUrl` (`ImageConfig` object used in `Header` and `Footer`)
  - `footerQuote`, `copyrightText`
  - `utilityAdmissionCta` & `mobileAdmissionCta` (`{ isVisible, label, path }`)
  - `footerSections` (`followUsTitle`, `quickLinksTitle`, `communityTitle`, `officeTitle`)
  - `socialLinks` (`facebook`, `instagram`, `youtube`, `linkedin`, `whatsapp`, `x`) — each has `{ isVisible, isClickable, url, label }`. When `url` is `""`, `DynamicSocialLinks` renders the icon as a non-clickable badge.
- **`menu.contact.contactDetails`**:
  - Used by `/contact`, `UtilityBar`, `Footer`, Home contact cards, and `AboutPage`.
  - Contains `addressLine1`, `addressLine2`, `cityStatePin`, `phonePrimary`, `phoneAdmissions`, `emailGeneral`, `emailAdmissions`, `officeHours`, `affiliationLabel`.
  - `menu.contact.campusMap` holds `mapEmbedUrl`, `mapDirectionsUrl`, `title`, and `directionsLabel`.

---

## 4. Key Section & Item Rules

### Announcements Ticker (`menu.home.announcements`)
- Controlled by `isVisible`, `badgeLabel`, `mobileBadgeLabel`, and `items[]`.
- Each item is shown only when:
  1. `item.isVisible !== false`
  2. `item.status === "published"`
  3. `item.is_active === true`
  4. Current date is `>= publish_date` and (`expiry_date` is unset or `<= expiry_date`).

### Academic Programs (`menu.academic.programs`)
- Shared by both `/` (when `menu.home.academicPrograms.isVisible !== false`) and `/academics` (when `menu.academic.programs.isVisible !== false`).
- Contains `items[]`: `early-years`, `primary`, `middle-primary`. Each item defines `tabLabel`, `stageTitle`, `ageGroup`, `nepStage`, `description`, `features[]` (with `iconKey`), `activities[]`, and `photos[]` (full `ImageConfig` + `caption`).

### News, Events & Circulars (`menu.news-events`)
- `announcements.items[]`: Shown on `/news-events` (News tab) and `/` (up to `menu.home.news.maxItems`) only when `isPublished === true` and `isVisible !== false`.
- `events.items[]`: Shown when `events.isVisible !== false` and `item.isPublished === true`.
- `circulars.items[]`: Shown when `circulars.isVisible !== false` and `item.isPublished !== false`.

### Forms (`menu.admission.enquiryForm` & `menu.contact.contactForm`)
- Every field has `isVisible`, `label`, `placeholder`, and field-specific validation message keys (`errorRequired`, `errorMinLength`, `errorMaxLength`, `errorInvalid`).
- `src/lib/validation.ts` reads these exact messages dynamically for both client and server validation.

---

## 5. Safe Editing Checklist

1. Keep the root `"menu"` key and all property names intact.
2. Validate JSON formatting (no trailing commas, valid UTF-8 quotes).
3. Put new image assets in `public/images/` and reference them with a leading slash (e.g. `"/images/campus.jpg"`).
4. Run `npm run typecheck && npm run build` after editing `website-content.json` to confirm TypeScript compatibility and static generation succeed.
