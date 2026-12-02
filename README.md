# Sri Ramakrishna Mission Vivekananda Jnanapeetham (CBSE) — Frontend Application

A complete, responsive, production-oriented React + TypeScript frontend application for **Sri Ramakrishna Mission Vivekananda Jnanapeetham (CBSE)**, featuring a Classic Premium Academic public website, Website CMS, authentication flows, and role-based dashboards for Super Admin, School Admin, Principal, Teachers, Students, and Parents.

## Technology Stack

- **React 18 + Vite + TypeScript**
- **Tailwind CSS** (Custom academic palette: Deep Navy `#142B49`, Royal Gold `#C5A15A`, Ivory White `#F8F5ED`, Forest Green `#263C32`, Charcoal `#343A40`)
- **Typography**: Playfair Display, Montserrat, Inter
- **React Router DOM v6** (Protected & role-based routing)
- **Axios** (Centralized API client with JWT request & 401 session-expiration interceptors)
- **TanStack Query** (Server-state caching, mutations, and invalidation)
- **React Hook Form + Zod** (Schema-validated forms)
- **Recharts** (Attendance, admissions funnel, and academic performance visualizations)
- **Framer Motion** & **Lucide React**

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and set your backend API URL:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_ENABLE_MOCK_API=false
```

- Set `VITE_ENABLE_MOCK_API=true` during local frontend development when the Python FastAPI backend is not yet running.
- Set `VITE_ENABLE_MOCK_API=false` in staging/production so all requests go directly to your FastAPI server at `VITE_API_BASE_URL`.

### 3. Run Development Server

```bash
npm run dev
```

### 4. Type-Check and Production Build

```bash
npm run build
```

## Project Structure

```text
src/
  assets/          # Institutional campus & facility photography
  components/
    common/        # DataTable, Pagination, SearchBar, ImageLightbox, VideoPlayer, NotificationPanel, ErrorBoundary
    dashboard/     # StatCard and analytics widgets
    forms/         # AdmissionForm, ContactForm, LoginForm (React Hook Form + Zod)
    layout/        # UtilityBar, Header, Navigation, Footer, HeroBanner, Sidebar
  contexts/        # AuthContext (JWT session state & expiration handling)
  hooks/           # TanStack Query hooks (usePublicContent, usePortalData)
  layouts/         # PublicLayout, DashboardLayout
  pages/
    public/        # Home, About, Academics, Admissions, Facilities, Campus Life, Gallery, News & Events, Contact
    auth/          # Login, Forgot Password, Reset Password, Unauthorized
    admin/         # Admin Overview, People, Academics, Operations, Website CMS
    principal/     # Principal Executive Dashboard
    teacher/       # Teacher Portal (Classes, Attendance Entry, Homework, Marks, Timetable, Leave)
    student/       # Student Portal (Timetable, Attendance, Homework, Results, Resources, Events)
    parent/        # Parent Portal (Linked Child Selector, Attendance, Results, Homework, Fees, Communication)
  routes/          # AppRouter & ProtectedRoute
  services/        # Centralized Axios client, authService, publicService, cmsService, portalService
  styles/          # Tailwind CSS & Classic Academic design tokens
  types/           # TypeScript domain models
  utils/           # Formatters, RBAC helpers, className utility
```

## Role-Based Security Note

Frontend route guards (`ProtectedRoute`) improve navigation UX by gating UI routes by role (`SUPER_ADMIN`, `SCHOOL_ADMIN`, `PRINCIPAL`, `TEACHER`, `STUDENT`, `PARENT`, `GUEST`). All authorization checks, parent-child data scoping, and mutations must be enforced independently by the Python FastAPI backend.
