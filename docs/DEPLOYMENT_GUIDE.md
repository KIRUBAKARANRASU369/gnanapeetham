# Deployment Guide

---

## 1. Hosting Requirements

Because this Next.js App Router application includes server-side **Route Handlers** (`/api/public/content`, `/api/public/announcements`, `/api/public/admissions/enquiries`, `/api/public/contact`) and dynamic sitemap/robots generation, it requires a **Node.js / Next.js server runtime** such as:

- **Vercel** (recommended zero-config Next.js deployment)
- **Node.js VPS / Docker / Render / Railway** running `npm run build && npm run start`

> **Static Hosting Limitation (GitHub Pages):**
> Static hosting providers (such as GitHub Pages via `output: 'export'`) cannot execute Next.js `POST` Route Handlers (`/api/public/admissions/enquiries` and `/api/public/contact`) or `force-dynamic` server routes (`/api/public/announcements`). For that reason, `.github/workflows/deploy.yml` was updated to run CI verification (`typecheck`, `lint`, `build`) while production hosting should target a Next.js-compatible runtime.

---

## 2. Environment Variables

Configure these environment variables in your hosting provider (never commit `.env`):

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | `http://localhost:3000` | Used for `metadataBase`, canonical URLs, Open Graph URLs, `sitemap.xml`, and `robots.txt`. Set to `https://www.rkmvjp.in` in production. |
| `NEXT_PUBLIC_BASE_PATH` | Optional | Empty | Subpath prefix if hosted under a directory instead of root. |
| `ENQUIRY_WEBHOOK_URL` | Optional | Empty | HTTPS endpoint (e.g., serverless database API, CRM webhook, or form backend) to permanently persist Admissions and Contact form submissions. |
| `ENQUIRY_WEBHOOK_SECRET` | Optional | Empty | Shared secret sent in the `X-Webhook-Secret` header to `ENQUIRY_WEBHOOK_URL`. |

---

## 3. Build & Verification Commands

```bash
npm ci
npm run typecheck
npm run lint
npm run build
npm run start
```

### Post-Deployment Checklist
1. Verify all active routes (`/`, `/about`, `/academics`, `/admissions`, `/news-events`, `/contact`) return `200 OK`.
2. Verify `/sitemap.xml` and `/robots.txt` output the production domain from `NEXT_PUBLIC_SITE_URL`.
3. Test `GET /api/public/announcements` and submit a test enquiry on `/contact` or `/admissions` (verify webhook delivery if `ENQUIRY_WEBHOOK_URL` is configured).
4. Verify custom domain DNS (`CNAME`: `www.rkmvjp.in`) points to the Next.js hosting provider.
