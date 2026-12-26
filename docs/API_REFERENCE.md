# API Reference

All server-side endpoints are implemented as Next.js App Router Route Handlers under `src/app/api/public/`. All content endpoints read directly from `src/data/website-content.json` via `src/lib/content.ts`.

---

## 1. Read-Only Content Endpoints

### `GET /api/public/content`
- **File:** `src/app/api/public/content/route.ts`
- **Purpose:** Returns the public `website-content.json` payload.
- **Response (`200 OK`):**
  ```json
  {
    "success": true,
    "data": { "menu": { ... } }
  }
  ```
- **Error (`500`):** `{ "success": false, "error": "Unable to load website content." }`

### `GET /api/public/announcements`
- **File:** `src/app/api/public/announcements/route.ts` (`dynamic = 'force-dynamic'`)
- **Purpose:** Evaluates `menu.home.announcements.items` against current server time via `getActiveAnnouncements()` and returns currently live announcements sorted newest-first.
- **Response (`200 OK`):**
  ```json
  {
    "success": true,
    "isVisible": true,
    "items": [
      {
        "id": "ann-1",
        "isVisible": true,
        "title": "Admissions Open for Academic Session 2027–28",
        "description": "...",
        "link": "/admissions",
        "publish_date": "2026-11-28",
        "expiry_date": "2027-02-28",
        "status": "published",
        "is_active": true
      }
    ],
    "total": 1
  }
  ```

---

## 2. Form Submission Endpoints

### `POST /api/public/admissions/enquiries`
- **File:** `src/app/api/public/admissions/enquiries/route.ts`
- **Purpose:** Validates and processes an online admission enquiry using `createAdmissionEnquirySchema(content.menu.admission.enquiryForm)` (`src/lib/validation.ts`) and `saveAdmissionEnquiry()` (`src/lib/enquiryStorage.ts`).
- **Request Body (`application/json`):**
  ```json
  {
    "studentName": "Aarav Sharma",
    "dateOfBirth": "2018-05-10",
    "applyingForStage": "Primary Education",
    "parentName": "Smt. Kavita Sharma",
    "email": "parent@example.com",
    "phone": "+91 98765 43210",
    "previousSchool": "Optional",
    "city": "Kanchipuram",
    "message": "Optional notes"
  }
  ```
- **Success Response (`201 Created`):**
  ```json
  {
    "success": true,
    "data": {
      "studentName": "Aarav Sharma",
      "dateOfBirth": "2018-05-10",
      "applyingForStage": "Primary Education",
      "parentName": "Smt. Kavita Sharma",
      "email": "parent@example.com",
      "phone": "+91 98765 43210",
      "previousSchool": "Optional",
      "city": "Kanchipuram",
      "message": "Optional notes",
      "id": "adm-1765982400000",
      "referenceNumber": "SRKM-ADM-2026-3696",
      "status": "NEW",
      "submittedAt": "2026-12-17T14:42:00.000Z",
      "persisted": false,
      "persistenceMode": "ephemeral",
      "persistenceNotice": "Validated and received by the Next.js server without a connected database or webhook. Configure ENQUIRY_WEBHOOK_URL to persist submissions permanently."
    }
  }
  ```
- **Error Responses:**
  - `400 Bad Request`: `{ "success": false, "error": "Invalid JSON request body." }`
  - `403 Forbidden`: `{ "success": false, "error": "Admissions enquiry form is currently closed." }`
  - `422 Unprocessable Entity`: `{ "success": false, "error": "<first issue>", "fieldErrors": { ... } }`
  - `500 Internal Server Error`: `{ "success": false, "error": "Unable to process admission enquiry at this time. Please try again later." }`

### `POST /api/public/contact`
- **File:** `src/app/api/public/contact/route.ts`
- **Purpose:** Validates and processes a general contact enquiry using `createContactEnquirySchema(content.menu.contact.contactForm)` and `saveContactEnquiry()`.
- **Request Body (`application/json`):**
  ```json
  {
    "name": "Sri Prakash Nair",
    "phone": "+91 98111 22334",
    "email": "visitor@example.com",
    "subject": "Campus visit",
    "message": "Requesting campus visit timing details."
  }
  ```
- **Success Response (`201 Created`):**
  Returns `{ success: true, data: { ...fields, id, referenceNumber: "SRKM-CNT-...", status: "OPEN", submittedAt, persisted, persistenceMode, persistenceNotice } }`.
- **Error Responses:** `400`, `403`, `422` (with `fieldErrors`), `500`.
