# Forms and Validation

Both public enquiry forms use **React Hook Form** on the client and **shared Zod schema builders** (`src/lib/validation.ts`) on both client and server, with labels, placeholders, options, and error messages sourced from `src/data/website-content.json`.

---

## 1. Admission Enquiry Form (`AdmissionForm`)

- **Component:** `src/components/forms/AdmissionForm.tsx`
- **Locations:** Home page (`/`) under `menu.home.admissionsEnquiry` and Admissions page (`/admissions`) under `menu.admission.enquiryForm`.
- **Route Handler:** `POST /api/public/admissions/enquiries`
- **Fields & Validation Rules (when `isVisible !== false`):**

| Field | Input Type | Required | Validation Rule |
|---|---|---|---|
| `studentName` | `text` | Yes | Trimmed string, min 2 characters |
| `dateOfBirth` | `date` | Yes | Non-empty string |
| `applyingForStage` | `CustomDropdown` | Yes | Non-empty option from `fields.applyingForStage.options` |
| `parentName` | `text` | Yes | Trimmed string, min 2 characters |
| `email` | `email` | Yes | Valid email format |
| `phone` | `tel` | Yes | Matches `/^[+\d\s()-]{10,18}$/` |
| `previousSchool` | `text` | No | Optional, max 200 characters |
| `city` | `text` | Yes | Trimmed string, min 2 characters |
| `message` | `textarea` | No | Optional, max 500 characters |

---

## 2. Contact Enquiry Form (`ContactForm`)

- **Component:** `src/components/forms/ContactForm.tsx`
- **Location:** Contact page (`/contact`) under `menu.contact.contactForm`.
- **Route Handler:** `POST /api/public/contact`
- **Fields & Validation Rules (when `isVisible !== false`):**

| Field | Input Type | Required | Validation Rule |
|---|---|---|---|
| `name` | `text` | Yes | Trimmed string, min 2 characters |
| `phone` | `tel` | Yes | Matches `/^[+\d\s()-]{10,18}$/` |
| `email` | `email` | Yes | Valid email format |
| `subject` | `text` | Yes | Trimmed string, min 3 characters |
| `message` | `textarea` | Yes | Trimmed string, min 10 characters |

---

## 3. Submission Workflow & Persistence Behavior

1. **Duplicate Submit Prevention:** Submit button sets `disabled={isSubmitting}` and shows `submittingLabel` + spinner while awaiting the API response.
2. **Server Validation:** The Route Handler builds the identical Zod schema from `website-content.json` and rejects invalid payloads with `422 Unprocessable Entity`.
3. **Storage Abstraction (`src/lib/enquiryStorage.ts`):**
   - **When `ENQUIRY_WEBHOOK_URL` is configured:** Forwards validated payload via HTTPS `POST` (with optional `X-Webhook-Secret`) and returns `persisted: true, persistenceMode: "webhook"`.
   - **When `ENQUIRY_WEBHOOK_URL` is unset:** Stores temporarily in a capped (50-item) in-memory server buffer, returns `persisted: false, persistenceMode: "ephemeral"`, and displays `persistenceNotice` on the confirmation card so visitors and developers know permanent database/webhook storage is not yet connected.

---

## 4. Adding or Modifying a Field

1. Add or update the field entry under `enquiryForm.fields` or `contactForm.fields` in `src/data/website-content.json`.
2. Update `WebsiteFormFieldConfig` / `AdmissionEnquiryFormConfig` / `ContactFormConfig` in `src/types/websiteContent.ts`.
3. Update the Zod schema in `src/lib/validation.ts` and the JSX field in `AdmissionForm.tsx` or `ContactForm.tsx`.
