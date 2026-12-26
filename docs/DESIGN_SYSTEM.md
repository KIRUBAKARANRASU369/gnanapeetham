# Design System

The design system combines classic academic authority with a serene, devotional atmosphere inspired by traditional Ramakrishna Mission publications and modern editorial clarity.

---

## 1. Color Palette (`tailwind.config.ts`)

| Token | Hex | Usage |
|---|---|---|
| `navy` (`DEFAULT`) | `#142B49` | Primary headings, primary buttons, page banners, footer (`navy-900` `#091525`) |
| `gold` (`DEFAULT`) | `#C5A15A` | Ornamental dividers, active navigation underlines, accent badges, borders (`gold-700` `#8E6E30` for accessible text on light surfaces) |
| `ivory` (`DEFAULT`) | `#F8F5ED` | Page background, alternating section bands, warm summary cards |
| `white` | `#FFFFFF` | Card surfaces and alternating content sections |
| `forest` (`DEFAULT`) | `#263C32` | Vision & Mission dark section background, verification checkmarks, co-curricular badges |
| `charcoal` (`DEFAULT`) | `#343A40` | Body copy (`charcoal-500` `#495057`), secondary captions (`charcoal-400` `#6C757D`) |

---

## 2. Typography (`src/app/layout.tsx` & `tailwind.config.ts`)

- **Display / Headings (`font-serif`):** `Playfair Display` (`--font-playfair`) — applied to `h1`, `h2`, `h3`, `.font-display`, and institutional quotes.
- **UI / Navigation / Eyebrows (`font-heading`):** `Montserrat` (`--font-montserrat`) — applied to `button`, `nav`, `.font-ui`, uppercase tracking labels, and badges.
- **Body Copy (`font-sans`):** `Inter` (`--font-inter`) — optimized for legibility across long-form paragraphs and forms.

---

## 3. Shared CSS Classes (`src/app/globals.css`)

- **Layout:** `.container-academic` (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`), `.section-padding` (`py-16 md:py-24`).
- **Cards:** `.card-academic` (subtle `border-navy/10`, `rounded-xl`, `shadow-card`) and `.card-academic-hover` (gentle lift + `border-gold/50`).
- **Buttons:** `.btn-primary`, `.btn-gold`, `.btn-outline-navy`, `.btn-outline-light`.
- **Forms:** `.input-academic`, `.label-academic`.
- **Badges:** `.badge-gold`, `.badge-navy`, `.badge-forest`.

---

## 4. Animation & Accessibility Principles

- **Subtle Entrance & Scroll Reveals (`src/components/common/Reveal.tsx`):** Gentle `16px` vertical fade-in (`viewport={{ once: true, amount: 0.12 }}`). Automatically disabled when `prefers-reduced-motion` is enabled.
- **Hero & Tab Transitions:** Crossfade slides (`HeroBanner`) and smooth tab swaps (`AcademicProgramsSection`) respect `useReducedMotion()`.
- **Accessibility:**
  - `Skip to main content` link (`#main-content`) in `src/app/layout.tsx`.
  - Visible `#C5A15A` focus outlines (`*:focus-visible`).
  - Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`, `<article>`).
  - Keyboard-navigable dialogs (`Escape`, `ArrowLeft`/`ArrowRight` in `ImageLightbox`, `Escape` in `VideoPlayer` & News/Event modals) and accessible `CustomDropdown` comboboxes.
