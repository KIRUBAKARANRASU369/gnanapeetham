# Project Structure

This guide documents the actual folder and file layout of the Next.js application.

```text
.
├── .env.example                      # Environment variable template
├── .eslintrc.json                    # ESLint config (next/core-web-vitals, next/typescript)
├── .github/workflows/deploy.yml      # GitHub Actions CI verification (typecheck, lint, build)
├── .gitignore                        # Git ignore rules (.next, out, node_modules, .env)
├── CNAME                             # Custom domain file (www.rkmvjp.in)
├── README.md                         # Project overview and quickstart
├── docs/                             # Team technical & functional documentation
├── next.config.ts                    # Next.js configuration (image patterns, poweredByHeader)
├── package.json                      # Dependencies and npm scripts
├── postcss.config.mjs                # PostCSS configuration (tailwindcss, autoprefixer)
├── public/
│   ├── school-logo.png               # School emblem icon (favicon / fallback)
│   └── images/                       # Static campus & program photography referenced by JSON
├── tailwind.config.ts                # Tailwind theme tokens (navy, gold, ivory, forest, fonts)
├── tsconfig.json                     # TypeScript configuration (@/* path alias)
└── src/
    ├── app/
    │   ├── globals.css               # Tailwind layers, component classes, ticker & progress keyframes
    │   ├── layout.tsx                # Root App Router layout, fonts, JSON-LD, NavigationProgress, Header & Footer
    │   ├── loading.tsx               # Route transition loading fallback
    │   ├── not-found.tsx             # 404 fallback page
    │   ├── page.tsx                  # Home page (/)
    │   ├── robots.ts                 # Dynamic /robots.txt generator
    │   ├── sitemap.ts                # Dynamic /sitemap.xml generator
    │   ├── about/page.tsx            # About Us (/about)
    │   ├── academics/page.tsx        # Academics (/academics)
    │   ├── admissions/page.tsx       # Admissions (/admissions)
    │   ├── campus-life/page.tsx      # Campus Life (/campus-life)
    │   ├── contact/page.tsx          # Contact Us (/contact)
    │   ├── facilities/page.tsx       # Facilities (/facilities)
    │   ├── gallery/page.tsx          # Photo & Video Gallery (/gallery)
    │   ├── news-events/page.tsx      # News, Events & Circulars (/news-events)
    │   └── api/public/
    │       ├── announcements/route.ts
    │       ├── admissions/enquiries/route.ts
    │       ├── contact/route.ts
    │       └── content/route.ts
    ├── components/
    │   ├── common/                   # Shared reusable UI & media components
    │   ├── forms/                    # AdmissionForm.tsx, ContactForm.tsx
    │   ├── home/                     # Homepage interactive sections & client islands
    │   ├── layout/                   # Header, UtilityBar, Navigation, Ticker, Hero, Footer, Banner
    │   └── pages/                    # Sub-page client islands (AdmissionsFaq, Gallery, NewsEvents)
    ├── data/
    │   └── website-content.json      # Single source of truth for all school data & visibility
    ├── lib/
    │   ├── content.ts                # Centralized JSON reader, filters, & menu helpers
    │   ├── enquiryStorage.ts         # Modular form submission storage (webhook / ephemeral)
    │   ├── seo.ts                    # Dynamic Next.js Metadata & School JSON-LD builder
    │   └── validation.ts             # Shared Zod schemas built from JSON field rules
    ├── types/
    │   ├── index.ts                  # Shared public domain & form types
    │   └── websiteContent.ts         # Exact TypeScript interfaces for website-content.json
    └── utils/
        ├── announcements.ts          # Publish/expiry date evaluation helpers
        ├── cn.ts                     # Class name join helper
        ├── formatters.ts             # Date formatting helper (en-IN)
        ├── iconMap.tsx               # Maps CMS iconKey strings to Lucide icons
        └── media.ts                  # ImageConfig normalization & URL resolution
```

---

## Where to Make Common Changes

| Task | Target Location |
|---|---|
| Update school name, text, links, visibility, or image flags | `src/data/website-content.json` |
| Add static photography | `public/images/` (then reference `/images/<filename>` in `website-content.json`) |
| Add or adjust reusable data query helpers | `src/lib/content.ts` |
| Update color palette, typography, or utility classes | `tailwind.config.ts` and `src/app/globals.css` |
| Add a new public page | Create `src/app/<route>/page.tsx` and register its config in `website-content.json` + `src/types/websiteContent.ts` |
| Add or edit a reusable component | `src/components/common/`, `layout/`, `home/`, `forms/`, or `pages/` |
| Add or update an API endpoint | `src/app/api/public/<endpoint>/route.ts` |
| Update form validation rules | `src/lib/validation.ts` and `src/data/website-content.json` |
