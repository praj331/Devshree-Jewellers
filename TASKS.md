# Tasks and Milestones — Devshree Jewellers

Use this file as the working checklist. Do not mark tasks complete until tested.

## Phase 0 — Planning
- [ ] Review and confirm documentation.
- [ ] Confirm page inventory and navbar.
- [ ] Confirm product catalogue fields and variants.
- [ ] Confirm guest cart/wishlist policies.
- [ ] Confirm payment provider/account readiness.
- [ ] Confirm image storage provider and license approach.
- [ ] Confirm deployment choices and budget/limits.

## Phase 1 — Repository and tooling
- [ ] Create root repository.
- [ ] Create separate `frontend/` and `backend/`.
- [ ] Create `.gitignore`.
- [ ] Create `.env.example` (no secrets).
- [ ] Initialize frontend React/Vite.
- [ ] Initialize backend Node/Express.
- [ ] Set up formatting/linting.
- [ ] Add initial README setup instructions.
- [ ] Verify independent frontend and backend start scripts.

## Phase 2 — Design system
- [ ] Import Cormorant Garamond and DM Sans.
- [ ] Define CSS/Tailwind design tokens.
- [ ] Define responsive spacing and typography.
- [ ] Create buttons, inputs, cards and basic UI primitives.
- [ ] Build navbar and footer.
- [ ] Test mobile layout and contrast.

## Phase 3 — Intro and homepage
- [ ] Build ivory intro scene.
- [ ] Build jewellery box interaction.
- [ ] Build gold glimmer/line transition.
- [ ] Build ring reveal/transition.
- [ ] Add skip and reduced-motion behavior.
- [ ] Build image-led emerald hero.
- [ ] Use approved/owned/licensed hero image and responsive crops.
- [ ] Add scroll indicator.
- [ ] Implement and test hero motion.

## Phase 4 — Editorial homepage
- [ ] Shop-by-collection section.
- [ ] Heritage/editorial section.
- [ ] Signature product section.
- [ ] Bridal section.
- [ ] Craftsmanship content section (not navbar item).
- [ ] Jewellery Finder.
- [ ] Gifting section.
- [ ] Enquiry/appointment section if in scope.
- [ ] Footer.
- [ ] Review motion, performance and accessibility.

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
- [ ] Configure backend environment variables.
- [ ] Build error middleware.
- [ ] Build validators.
- [ ] Build models.
- [ ] Build public catalogue APIs.
- [ ] Test APIs.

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
- [ ] Responsive QA on small mobile.
- [ ] Responsive QA on tablet.
- [ ] Desktop QA.
- [ ] Keyboard navigation.
- [ ] Reduced-motion.
- [ ] Contrast and alt text.
- [ ] Performance audit.
- [ ] API tests.
- [ ] Authentication/ownership tests.
- [ ] Checkout/payment tests.
- [ ] Security review.
- [ ] Broken links and missing images.
- [ ] Check no secrets or private data in repository.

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
Add dates, blockers, decisions and links to relevant commits here.
