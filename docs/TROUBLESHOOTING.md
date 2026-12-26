# Troubleshooting Guide

---

## 1. Startup & Build Errors

### `EADDRINUSE: address already in use :::3000`
- **Cause:** Another Next.js or Node server is already listening on port `3000`.
- **Fix:** Stop the existing process or run `npm run dev -- -p 3001` (or `npx next start -p 3001`).

### TypeScript errors after adding or moving routes
- **Cause:** Stale generated types in `.next/types/`.
- **Fix:** Run `npx next typegen && npm run typecheck`.

### `SyntaxError` in `src/data/website-content.json`
- **Cause:** Trailing comma or unescaped quote in JSON.
- **Fix:** Validate `src/data/website-content.json` with a JSON linter or `node -e "JSON.parse(require('fs').readFileSync('src/data/website-content.json','utf8'))"`.

---

## 2. Images & Media Issues

### Image shows placeholder icon instead of photo
- **Check:** Inspect the corresponding `ImageConfig` in `src/data/website-content.json`. If `"showing": false`, `DynamicImage` intentionally renders `ImagePlaceholder`.
- **Check:** Confirm the file exists in `public/images/` with exact case-sensitive filename matching `src`.

### Image appears blurred with an overlay tag
- **Cause:** `isBlur: true` and `isImageTag: true` are configured on that `ImageConfig` (e.g. `"Under Construction"` in `menu.academic.programs`). Set `isBlur: false` and `isImageTag: false` in `website-content.json` when ready to reveal.

### Video playback fails on sample videos
- **Check:** `menu.gallery.videos.items` currently references external sample `.mp4` URLs (`https://www.w3schools.com/html/mov_bbb.mp4`). Replace `videoUrl` with your hosted `.mp4` files in `public/videos/` or a CDN URL.

---

## 3. Hidden Pages or Missing Sections

### Visiting `/facilities`, `/campus-life`, or `/gallery` shows "Page Currently Unavailable"
- **Cause:** `menu.facilities.isVisible`, `menu['campus-life'].isVisible`, and `menu.gallery.isVisible` are set to `false` in `src/data/website-content.json`.
- **Fix:** Set `"isVisible": true` on the desired menu item in `src/data/website-content.json` and rebuild.

### Announcement Ticker is not visible
- **Check:** `menu.home.announcements.isVisible` must be `true`, and at least one item must have `isVisible !== false`, `status: "published"`, `is_active: true`, and current date within `publish_date` and `expiry_date`.

---

## 4. Form & API Errors

### Form confirmation displays an ephemeral storage notice
- **Cause:** `ENQUIRY_WEBHOOK_URL` is not configured in `.env` / hosting environment variables.
- **Fix:** Configure `ENQUIRY_WEBHOOK_URL` (and optionally `ENQUIRY_WEBHOOK_SECRET`) to forward validated submissions to persistent storage.

### `422 Unprocessable Entity` on `POST /api/public/*`
- **Cause:** Request payload failed server-side Zod validation (`src/lib/validation.ts`). Check the `fieldErrors` map in the JSON response.
