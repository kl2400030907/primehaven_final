# Project memory

## Product intent & audience

- PrimeHaven Real Estate Platform: modern real estate management frontend.
- Three user roles with distinct dashboards: **client**, **agent**, **admin**.
- Razorpay payment integration (assumed for booking/transactions).
- Frontend is meant to pair with a Spring Boot microservices backend (not built here).

## Brand personality & voice

- Professional real-estate platform tone; clear, explorable UI.
- Transparency about data source — demo mode is always visibly labelled (banner on login, badge in topbar).

## Visual design & UX direction

- Responsive layout via Tailwind CSS; component-based React UI.
- Dashboard topbar carries contextual badges (e.g., demo-data indicator).
- Login page supports demo hints/banner with test credentials.
- Pages to support: properties, inquiries, visits, auth, role-specific dashboards.

## Decisions, constraints & rationale

- **Demo data mode enabled by default** (`VITE_DEMO_DATA_MODE` env var; default true).
  - Rationale: backend at `localhost:8080` (API Gateway) is not running in preview, causing network errors on every API call.
  - Demo layer returns local sample properties, inquiries, visits, and auth responses so UI is fully explorable.
- Demo and real API share the same service interfaces — switching is instant via env flag only.
- To connect real backend: set `VITE_DEMO_DATA_MODE=false` in `.env`; no other changes needed.
- Real API base: `http://localhost:8080` (Spring Boot API Gateway).
- Build verified passing after demo-data wiring.

## Open questions & assumptions

- Exact Razorpay flow (checkout vs. subscription, success/failure handling) not yet detailed.
- Backend API contracts (endpoints, payloads) inferred only from frontend service usage — may need alignment.
- Auth token shape/persistence assumed from demo responses; real backend may differ.
- Property/inquiry/visit data models inferred from demo data; verify against backend entities.