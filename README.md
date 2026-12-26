# Ramakrishna Mission Vivekananda Jnanapeetham (CBSE) — Public Website

Public-facing Next.js (App Router) school website migrated from React + Vite, powered by `src/data/website-content.json` as the single source of truth for institutional identity, navigation, page visibility, and content.

> **Scope:** Public website only (no admin portal or management dashboard).

---

## Technology Stack

- **Framework:** Next.js 15 (`next` ^15.5.31, App Router)
- **UI & Language:** React 18, TypeScript 5
- **Styling:** Tailwind CSS 3 (`#142B49` Deep Navy, `#C5A15A` Royal Gold, `#F8F5ED` Ivory, `#263C32` Forest Green)
- **Typography:** `Playfair Display`, `Montserrat`, `Inter` via `next/font/google`
- **Forms & Validation:** React Hook Form + Zod + `@hookform/resolvers`
- **Animations & Icons:** Framer Motion (`prefers-reduced-motion` aware) + Lucide React

---

## Prerequisites

- **Node.js:** v20 or later (verified on Node v24.4.0)
- **npm:** v10 or later

---

## Getting Started (Local Setup)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` (or create `.env.local`):

```bash
cp .env.example .env
```

Available variables in `.env.example`:
- `NEXT_PUBLIC_SITE_URL` — Canonical site URL (default `http://localhost:3000`).
- `NEXT_PUBLIC_BASE_PATH` — Optional subpath prefix if hosted under a subdirectory (leave empty for root).
- `ENQUIRY_WEBHOOK_URL` — Optional external webhook URL for persisting Admissions and Contact form enquiries. When unset, form submissions run in validated ephemeral mode without permanent storage.
- `ENQUIRY_WEBHOOK_SECRET` — Optional shared secret sent in the `X-Webhook-Secret` request header when forwarding to `ENQUIRY_WEBHOOK_URL`.

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production Build & Start

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

- `npm run start` launches the production server on [http://localhost:3000](http://localhost:3000).
- To run on a custom port: `npx next start -p 3001`.

---

## Common Startup Troubleshooting

- **Port 3000 already in use:** Run `npm run dev -- -p 3001` or stop the conflicting Node process.
- **TypeScript stale cache:** Delete `.next/` and run `npx next typegen && npm run typecheck`.
- **Invalid JSON edits:** Validate `src/data/website-content.json` before building; syntax errors in JSON will fail `npm run build`.

---

## Deployment Overview

Because this project uses Next.js Server Components and API Route Handlers (`src/app/api/public/...`), deploy to a Node.js / Next.js compatible host such as **Vercel**, **Render**, **Railway**, or a Node.js server running `npm run build && npm run start`. Static-only hosting such as GitHub Pages cannot execute Next.js API Route Handlers.

---

## Detailed Documentation (`docs/`)

- [Project Architecture](docs/PROJECT_ARCHITECTURE.md)
- [Project Structure](docs/PROJECT_STRUCTURE.md)
- [Website Content Guide (`website-content.json`)](docs/WEBSITE_CONTENT_GUIDE.md)
- [Pages and Routes](docs/PAGES_AND_ROUTES.md)
- [Component Reference](docs/COMPONENT_REFERENCE.md)
- [Buttons and Interactions Inventory](docs/BUTTONS_AND_INTERACTIONS.md)
- [Features and Workflows](docs/FEATURES_AND_WORKFLOWS.md)
- [Image Configuration Guide](docs/IMAGE_CONFIGURATION_GUIDE.md)
- [API Reference](docs/API_REFERENCE.md)
- [Forms and Validation](docs/FORMS_AND_VALIDATION.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Deployment Guide](docs/DEPLOYMENT_GUIDE.md)
- [Developer Guide](docs/DEVELOPER_GUIDE.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Changelog](docs/CHANGELOG.md)
