# Architecture — Devshree Jewellers

## 1. Architecture goal

Keep the React frontend and Node/Express backend in separate folders and separate runtime applications. Frontend communicates with backend through documented HTTP APIs. Database access belongs to the backend, not browser code.

## 2. High-level architecture

```mermaid
flowchart TD
    A[Customer Browser / Mobile Browser] --> B[React Frontend]
    B -->|HTTPS API requests| C[Node.js + Express API]
    C --> D[Mongoose Models]
    D --> E[(MongoDB)]
    C --> F[Payment Provider]
    C --> G[Image Storage Provider]
```

Frontend is deployed separately from backend when hosting is selected. Backend connects to a managed or self-hosted database that is reachable in production. Local development uses MongoDB Community Server.

## 3. Root layout

```text
Devshree-Jewellers/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── routes/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── data/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── services/
│   │   ├── validators/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   ├── package.json
│   └── .env
├── README.md
├── PROJECT_REQUIREMENTS.md
├── DESIGN_SYSTEM.md
├── ARCHITECTURE.md
├── DATABASE_SCHEMA.md
├── API_DOCUMENTATION.md
├── USER_FLOWS.md
├── TASKS.md
├── DEPLOYMENT.md
├── .env.example
└── .gitignore
```

## 4. Frontend responsibilities

- Render routes and pages.
- Display product and collection data.
- Manage UI state.
- Make API requests through a shared service layer.
- Manage form state and client-side UX validation.
- Use server validation as the source of truth.
- Store only non-sensitive state in local storage.
- Do not store passwords, secrets or privileged tokens in local storage.
- Avoid direct database connections from frontend.
- Provide loading, error and empty states.

### Planned component groupings (illustrative)
- `components/common`: buttons, input, modal, loader, pagination.
- `components/navigation`: navbar, mobile menu, footer.
- `components/intro`: intro scene, box, transition.
- `components/hero`: hero content, scroll indicator.
- `components/product`: cards, gallery, specs, viewer.
- `components/collection`: collection tiles.
- `components/cart`: cart items, summary.
- `components/account`: account forms.
- `components/editorial`: story/bridal/craft sections.

Do not create all components in advance; create them as milestones require.

## 5. Backend responsibilities

- API routing.
- Request validation.
- Authentication/session handling.
- Authorization for customer-owned data.
- Business logic.
- Price and stock validation.
- Database access.
- Payment verification and webhook handling.
- Error handling.
- Logging without leaking secrets or customer data.
- Rate limiting and security middleware.

### Backend layers
- Routes: endpoint definition and middleware ordering.
- Controllers: request/response orchestration.
- Services: business logic.
- Models: Mongoose schemas and database access.
- Validators: input validation.
- Middleware: authentication, error handling, request controls.
- Config: database, environment and integration settings.

Avoid controllers containing large business-logic blocks. Keep services testable.

## 6. API client

Create one frontend API client/service layer:
- Base URL comes from a frontend environment variable.
- Handles JSON and expected errors consistently.
- Adds credentials when cookie-based sessions are used.
- Does not expose server secrets.
- Avoid duplicating fetch logic in every component.

## 7. Authentication architecture

Choose and document one approach before implementation. Preferred browser approach is a server-managed session or short-lived token in secure HTTP-only cookie, with appropriate CSRF protections and cookie settings. Do not place long-lived authentication secrets in local storage.

Authentication requirements:
- Hash passwords using a suitable password-hashing algorithm/library.
- Never return password hashes.
- Validate login and registration.
- Protect account routes.
- Enforce ownership for profile, wishlist, address and order endpoints.
- Rate-limit authentication endpoints.
- Provide logout/session invalidation.
- Implement reset flow only with secure tokens and expiry.

## 8. Database architecture

- MongoDB Community Server for local development.
- Mongoose for models and validation.
- MongoDB Compass is a GUI client, not the database server.
- Database access only from backend.
- Define indexes deliberately.
- Use transactions when supported/appropriate for order and stock workflows.
- Seed data is for development and must be clearly distinguished from real products.
- Store image URLs and metadata in MongoDB, not large image binaries.

## 9. Image storage

A cloud image provider such as Cloudinary may be used after configuration and pricing/limits are checked. Store asset URLs, alt text, dimensions, version/identifier and ordering as appropriate. Use owned or licensed assets.

Do not place provider secrets in frontend. Use signed upload or backend-controlled upload flows where necessary.

## 10. Payment architecture

- Frontend initiates checkout request.
- Backend validates cart, price, variants, availability and addresses.
- Backend creates a pending order/payment record.
- Provider checkout is initiated using server-generated data.
- Backend verifies payment response/signature and webhook events.
- Backend changes order/payment status only after verification.
- Handle pending, failure, success, duplicate and out-of-order events.
- Never trust client-side payment success.
- Never store card data.

## 11. Deployment architecture (future)

- Frontend host serves built React app.
- Backend host serves API.
- Database host must be reachable from backend and must be reviewed for cost, quotas, security and reliability.
- Image host serves assets.
- Configure CORS for only the necessary frontend origin(s).
- Secrets are configured through hosting environment variables.
- HTTPS is required for production.
- Local MongoDB is not directly exposed publicly.

## 12. Testing

- Unit tests for business logic.
- API tests for validation/authentication/ownership.
- Integration tests for database workflows.
- Manual responsive testing.
- Checkout/payment tests using provider's test environment.
- No live customer/payment data in test fixtures.

## 13. Architecture decisions to confirm before coding

- React JavaScript vs TypeScript.
- Authentication/session strategy and cookie/CSRF implementation.
- Validation library.
- Payment provider and account availability.
- Image provider and upload strategy.
- Guest wishlist/cart persistence policy.
- Product variant and inventory model.
- Order lifecycle/status definitions.
- Appointment/enquiry handling.
- Deployment services and their costs/limits.
