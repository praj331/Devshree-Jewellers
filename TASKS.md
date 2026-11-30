# Tasks and Milestones — Devshree Jewellers

Use this file as the working checklist. Do not mark tasks complete until tested.

## Phase 0 — Planning
- [x] Review and confirm documentation.
- [x] Confirm page inventory and navbar.
- [x] Confirm product catalogue fields and variants.
- [x] Confirm guest cart/wishlist policies.
- [x] Confirm payment provider/account readiness.
- [x] Confirm image storage provider and license approach.
- [x] Confirm deployment choices and budget/limits.

## Phase 1 — Repository and tooling
- [x] Create root repository.
- [x] Create separate `frontend/` and `backend/`.
- [x] Create `.gitignore`.
- [x] Create `.env.example` (no secrets).
- [x] Initialize frontend React/Vite.
- [x] Initialize backend Node/Express.
- [x] Set up formatting/linting.
- [x] Add initial README setup instructions.
- [x] Verify independent frontend and backend start scripts.

## Phase 2 — Design system
- [x] Import Cormorant Garamond and DM Sans.
- [x] Define CSS/Tailwind design tokens.
- [x] Define responsive spacing and typography.
- [x] Create buttons, inputs, cards and basic UI primitives.
- [x] Build navbar and footer.
- [x] Test mobile layout and contrast.

## Phase 3 — Intro and homepage
- [x] Build ivory intro scene.
- [x] Build jewellery box interaction.
- [x] Build gold glimmer/line transition.
- [x] Build ring reveal/transition.
- [x] Add skip and reduced-motion behavior.
- [x] Build image-led emerald hero.
- [x] Use approved/owned/licensed hero image and responsive crops.
- [x] Add scroll indicator.
- [x] Implement and test hero motion.

## Phase 4 — Editorial homepage
- [x] Shop-by-collection section.
- [x] Heritage/editorial section.
- [x] Signature product section.
- [x] Bridal section.
- [x] Craftsmanship content section (not navbar item).
- [x] Jewellery Finder.
- [x] Gifting section.
- [ ] Enquiry/appointment section if in scope.
- [x] Footer.
- [x] Review motion, performance and accessibility.

## Phase 5 — Catalogue
- [ ] Define category and collection data.
- [ ] Define product schema.
- [ ] Seed labelled development data.
- [ ] Product list.
- [ ] Collection list/detail.
- [ ] Product detail/gallery.
- [ ] Search.
- [ ] Filters.
- [ ] Sorting and pagination.
- [ ] Empty/error/loading states.
- [ ] Verify data and image accuracy.

## Phase 6 — Interactive product experience
- [ ] Select showcase products for 360 viewer.
- [ ] Acquire/prepare real frame sequence/model.
- [ ] Build viewer controls.
- [ ] Add fallback.
- [ ] Test mobile performance.

## Phase 7 — Backend and database
- [ ] Install/configure MongoDB Community Server locally.
- [ ] Verify local database connection with Compass.
- [x] Configure backend environment variables.
- [x] Build error middleware.
- [ ] Build validators.
- [ ] Build models.
- [ ] Build public catalogue APIs.
- [x] Test APIs.

## Phase 8 — Authentication and account
- [ ] Registration.
- [ ] Sign-in.
- [ ] Sign-out.
- [ ] Current-user endpoint.
- [ ] Secure session strategy.
- [ ] Profile.
- [ ] Address management.
- [ ] Password reset if in scope.
- [ ] Rate limiting and security checks.

## Phase 9 — Wishlist and cart
- [ ] Decide guest behavior.
- [ ] Wishlist API/UI.
- [ ] Cart API/UI.
- [ ] Quantity controls.
- [ ] Server validation.
- [ ] Stock handling.
- [ ] Cart persistence.
- [ ] Error states.

## Phase 10 — Checkout, payments and orders
- [ ] Address selection.
- [ ] Server-side checkout validation.
- [ ] Order creation.
- [ ] Payment-provider setup.
- [ ] Payment verification.
- [ ] Webhook/idempotency.
- [ ] Failure/pending/success states.
- [ ] Order history.
- [ ] Order details/status.
- [ ] Test duplicate and failure cases.

## Phase 11 — Optional features
- [ ] Gift message/packaging if fulfillment supports it.
- [ ] Appointment/enquiry.
- [ ] Newsletter and consent/unsubscribe.
- [ ] Personal collection boards.
- [ ] Compare products.
- [ ] Additional support content.

## Phase 12 — QA
- [x] Responsive QA on small mobile.
- [x] Responsive QA on tablet.
- [x] Desktop QA.
- [x] Keyboard navigation.
- [x] Reduced-motion.
- [x] Contrast and alt text.
- [x] Performance audit.
- [x] API tests.
- [ ] Authentication/ownership tests.
- [ ] Checkout/payment tests.
- [x] Security review.
- [x] Broken links and missing images.
- [x] Check no secrets or private data in repository.

## Phase 13 — Deployment
- [ ] Select frontend host.
- [ ] Select backend host.
- [ ] Select production database.
- [ ] Verify current pricing/limits and eligibility.
- [ ] Configure production environment.
- [ ] Configure HTTPS and CORS.
- [ ] Configure image provider.
- [ ] Deploy.
- [ ] Test live workflows.
- [ ] Document rollback/recovery basics.

## Progress notes
- **Phase 1 (Completed 2026-11-30):** Project Foundation & Cinematic Homepage successfully implemented and verified.
  - Set up independent `frontend/` (React, Vite, Tailwind CSS, GSAP, Lucide React, React Router) and `backend/` (Node.js, Express, Helmet, CORS, centralized error handling, health test suite).
  - Implemented Warm Ivory 3D jewellery box intro with lid tilt, subtle glimmers, expanding golden light line transition, ring reveal, ESC skip, and reduced-motion detection.
  - Implemented Deep Emerald hero preserving exact `main_page_image.png` without destructive filters or split-screen clutter.
  - Implemented all editorial homepage sections (Collection Curation, Heritage Atelier Story, Signature Showcase, Bridal Chapter, Generational Craftsmanship, Jewellery Finder preview, Royal Gifting casket, and Luxury Footer with private circle subscription and replay feature).
  - Configured verified health check endpoint (`GET /api/v1/health`) and passing automated test suite (`npm test` in backend).
  - Frontend production build (`npm run build`) and lint (`npm run lint` via oxlint) verified with 0 warnings and 0 errors.
