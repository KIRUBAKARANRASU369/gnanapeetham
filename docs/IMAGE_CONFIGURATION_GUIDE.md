# Image Configuration Guide

Every configurable image in `src/data/website-content.json` uses the `ImageConfig` structure defined in `src/types/websiteContent.ts` and rendered through **`DynamicImage`** (`src/components/common/DynamicImage.tsx`).

---

## 1. Asset Storage & Path Resolution

- Place static image files inside `public/images/` (e.g., `public/images/hero-campus.jpg`) and `public/school-logo.png`.
- Reference them in JSON with root-relative paths: `"/images/hero-campus.jpg"`.
- `resolveMediaUrl()` in `src/utils/media.ts` supports root-relative paths, `NEXT_PUBLIC_BASE_PATH` prefixes, `https://`/`http://` URLs, `data:`, and `blob:` URLs.
- Next.js `<Image>` handles responsive sizing and optimization (`next.config.ts` permits HTTPS remote patterns if external URLs are later added).

---

## 2. `ImageConfig` JSON Schema

Actual example from `src/data/website-content.json` (`menu.academic.programs.items[0].photos[0]`):

```json
{
  "isVisible": true,
  "src": "/images/program-early-years.jpg",
  "alt": "Early Years classroom with wooden Montessori learning toys and storybooks",
  "showing": true,
  "isBlur": true,
  "isImageTag": true,
  "imageTagText": "Under Construction",
  "isClickable": false,
  "link": "",
  "imageTagPosition": "center",
  "caption": "Joyful Early Years Learning Space"
}
```

### Property Behavior Matrix

| Property | Type | Behavior in `DynamicImage` |
|---|---|---|
| `src` | `string` | Path or URL to image asset. |
| `alt` | `string` | Accessible alternative text (falls back to `fallbackAlt` prop). |
| `showing` | `boolean` | `true`: renders `<Image>`. `false`: hides `<Image>` and renders `ImagePlaceholder` (Lucide `ImageIcon` + `aria-label`). |
| `isBlur` | `boolean` | `true`: applies `blur-[3px] scale-[1.03]`. When combined with `showOverlay`, adds a subtle dark scrim (`bg-navy-900/25`) for legibility. `false`: sharp image. |
| `isImageTag` | `boolean` | `true`: renders `ImageOverlayTag` when `imageTagText` is non-empty. `false`: no overlay tag. |
| `imageTagText` | `string` | Overlay badge text (e.g. `"Under Construction"`). |
| `imageTagPosition` | `'center' \| 'top' \| 'bottom'` | Controls vertical placement of `ImageOverlayTag`. |
| `isClickable` | `boolean` | `true` (with valid `link`): wraps image in Next.js `<Link>` (internal) or `<a target="_blank">` (external). `false`: non-clickable. |
| `link` | `string` | Destination internal path (`/about`) or `http(s)://` URL. |

---

## 3. Recommended Image Dimensions & Aspect Ratios

| Slot | Target Dimensions | Aspect Ratio | Where Applied |
|---|---|---|---|
| **Hero Banner** | Desktop `1440 × 420px` · Mobile `~390 × 240px` | `3.4:1` (Desktop) · `13:8` (Mobile) | `HeroBanner` (`src/components/layout/HeroBanner.tsx`) |
| **Feature / Intro Section** | `600 × 340px` | `16:9` (`aspect-video`) | `AcademicProgramsSection` single-photo showcase, `CampusLifePage` intro, `VideoPlayer` thumbnails |
| **Three-Column Content Cards** | `420 × 315px` | `4:3` (`aspect-[4/3]`) | `ContentCard` (`imageAspect="4/3"` default), `EventCard`, `GalleryGrid` |
| **Two-Column Feature Cards** | `600 × 400px` | `3:2` (`aspect-[3/2]`) | `ContentCard` (`imageAspect="3/2"`), `AcademicProgramsSection` multi-photo feature cards, `CampusLifePage` 2-col grid |

---

## 4. Common Configurations

1. **Blurred Image with Centered Tag (e.g. Construction in Progress):**
   `"showing": true, "isBlur": true, "isImageTag": true, "imageTagText": "Under Construction", "imageTagPosition": "center"`
2. **Placeholder Only (Hide Actual Photo):**
   `"showing": false` (renders `ImagePlaceholder` icon without requesting the image).
3. **Normal Clean Display:**
   `"showing": true, "isBlur": false, "isImageTag": false`

---

## 5. Troubleshooting Missing Images

- Verify the filename in `public/images/` matches `src` (case-sensitive on Linux production hosts).
- If an image fails to load at runtime, `DynamicImage`'s `onError` handler automatically switches to `ImagePlaceholder` so no broken browser icon appears and layout dimensions remain stable.
