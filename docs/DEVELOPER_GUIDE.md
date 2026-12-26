# Developer Guide

---

## 1. Local Setup & Branching

1. Clone the repository and install dependencies:
   ```bash
   npm install
   cp .env.example .env
   ```
2. Create a feature branch before editing:
   ```bash
   git checkout -b feat/your-change-name
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```

---

## 2. Common Development Tasks

### Updating Text, Links, Images, or Visibility
1. Edit `src/data/website-content.json`.
2. Do not hardcode school names, addresses, or page copy inside `.tsx` files.
3. Place new static images in `public/images/` and configure `ImageConfig` (`showing`, `isBlur`, `isImageTag`, etc.).

### Adding a New Reusable Component
1. Place shared UI in `src/components/common/` or `src/components/layout/`.
2. Keep components as **Server Components** by default; add `'use client'` only when React hooks (`useState`, `useEffect`), browser APIs, or Framer Motion/event handlers are required.
3. Document the component in `docs/COMPONENT_REFERENCE.md` and any new interactive elements in `docs/BUTTONS_AND_INTERACTIONS.md`.

### Adding a New Page
1. Add the page configuration in `src/data/website-content.json` (`menu.<key>`).
2. Update `MenuKey` and `WebsiteMenuMap` in `src/types/websiteContent.ts`.
3. Create `src/app/<route>/page.tsx` with `generateMetadata()` and `<PublicPageGuard>`.
4. Update `docs/PAGES_AND_ROUTES.md`.

### Adding or Updating an API Route Handler
1. Add `src/app/api/public/<path>/route.ts`.
2. Keep validation in `src/lib/validation.ts` and data loading in `src/lib/content.ts`.
3. Update `docs/API_REFERENCE.md`.

---

## 3. Pre-Commit & Pull Request Verification

Always run all checks before committing or opening a PR:

```bash
npm run typecheck
npm run lint
npm run build
```

Update the matching `docs/*.md` files and `docs/CHANGELOG.md` alongside every feature or configuration change.
