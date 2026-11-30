# Project Requirements — Devshree Jewellers

## 1. Purpose

Build a polished, customer-facing jewellery e-commerce website with a distinct Royal Indian Heritage × Modern Luxury identity. The website must support discovery, product evaluation, account features and a reliable shopping journey.

## 2. Scope boundaries

### Included (planned)
- Brand intro and homepage.
- Collections and product browsing.
- Search, filters and sorting.
- Product detail pages.
- Customer authentication and profile.
- Wishlist and cart.
- Checkout and payment integration, if configured.
- Order history and order-status display.
- Bridal and curated editorial content.
- Jewellery Finder (rule-based).
- Selected genuine 360-degree product viewer.
- Customer enquiries/appointment request, if prioritized.
- Responsive design and accessibility.
- Backend APIs, MongoDB data persistence and validation.

### Explicitly excluded from confirmed scope
- Admin dashboard or admin navigation.
- Separate Jewellery, Our Story and Craftsmanship navbar items.
- Fake AI recommendation claims.
- Fake reviews, sales data, certification claims, hallmark claims or invented product attributes.
- Fake 360-degree rotation using only a single static photo.
- Heavy, constantly running particle effects.
- A requirement to use MongoDB Atlas during local development.

Product/content management may initially be handled through seed data or controlled backend processes. A customer-facing admin panel is not part of this scope unless the owner later explicitly changes it.

## 3. Brand and experience requirements

- Brand style: Indian royal heritage combined with contemporary luxury.
- Palette: Deep Emerald `#153B32`, Warm Ivory `#F5F0E7`, Champagne Gold `#D9C7A2`, Royal Burgundy `#5A2332`, Dark Brown `#3B2923`, Soft Sand `#E8DED0`.
- Typography: Cormorant Garamond headings; DM Sans body/UI.
- Imagery: genuine/appropriately licensed photography, realistic texture and lighting; avoid obvious AI imagery and distorted details.
- Layout: refined whitespace, editorial rhythm, legible text and restrained ornament.
- Gold: accent only, not a large fill used everywhere.
- Animations: purposeful, lightweight and optional/reduced where motion sensitivity applies.

## 4. Functional requirements

### FR-01 Intro experience
- Show ivory intro scene with closed jewellery box.
- Provide a clear interaction cue.
- Click/tap triggers opening animation.
- Reveal subtle glimmers and expanding gold line.
- Ring emergence/growth transitions into the main homepage.
- Include skip control.
- Respect reduced-motion settings.
- Avoid trapping the visitor in animation or repeating it unnecessarily.

### FR-02 Homepage hero
- Show image-led hero on emerald/very dark background.
- Use image crop appropriate to device.
- Text and CTA remain readable and do not obstruct jewellery/face.
- Navbar remains usable.
- Hero motion is restrained.

### FR-03 Navigation
- Customer-oriented menu: Home, Collections, Bridal, Explore (labels may be refined).
- Search, wishlist, bag and sign-in/account actions.
- Do not add standalone Jewellery, Our Story or Craftsmanship navigation options.
- Mobile menu is accessible and touch-friendly.

### FR-04 Collections
- Show collection tiles and descriptions.
- Link tiles to relevant collection pages.
- Support responsive tile layout.
- Use accurate content and imagery.

### FR-05 Product listing
- Display product cards with image, name, price and availability information where accurate.
- Support filter and sort controls.
- Filter options may include category, metal, occasion, price, style and availability, only when supported by stored product data.
- Keep filter state understandable and shareable where practical.
- Provide empty, loading and error states.

### FR-06 Search
- Search products and collections.
- Show results, no-results and error states.
- Search should be usable on mobile.
- Do not imply intelligent AI search unless actually implemented.

### FR-07 Product details
- Product image gallery.
- Product title, price, description and verified specifications.
- Optional size/variant selection when applicable.
- Stock/availability status based on data.
- Add-to-cart and wishlist actions.
- Delivery information and policies.
- Care information.
- Related products.
- Certificate/hallmark information only when verified and applicable.

### FR-08 360-degree/3D viewer
- Support selected products only.
- Use actual image sequence or model.
- Provide controls and fallback image.
- Do not fake rotation from one image.
- Keep mobile performance reasonable.

### FR-09 Jewellery Finder
- Ask a small number of selections such as occasion, type, style and budget.
- Use deterministic rules/database filters.
- Display matching products and explain filter criteria.
- Include a reset/edit flow.
- Avoid claiming AI.

### FR-10 Customer account
- Registration, sign-in, sign-out.
- Profile editing.
- Password change/reset flow if implemented.
- Address management.
- Account feedback/error states.
- Authentication should be secure and never expose secrets.

### FR-11 Wishlist
- Add/remove product.
- Persist for signed-in users.
- Decide guest wishlist behavior during implementation (local persistence or require login) and document it.
- Provide move-to-cart and availability checks.

### FR-12 Cart
- Add/remove/update quantity.
- Display subtotal and any verified pricing/fees.
- Validate stock and variants.
- Persist appropriately.
- Handle unavailable products and price changes.
- Do not treat client-side totals as authoritative.

### FR-13 Checkout
- Address selection/entry.
- Order summary.
- Shipping information.
- Payment method selection, if supported.
- Server-side price/stock validation.
- Create order with clear pending/confirmed states.
- Prevent duplicate submissions.
- Handle failures safely.

### FR-14 Payment
- Integrate a selected provider only after account/setup.
- Verify payment server-side.
- Use webhooks where required.
- Never trust client-side payment success.
- Do not store card credentials.
- Test successful, failed, pending and duplicate payment cases.

### FR-15 Orders
- Customer can see order history and order details.
- Display order status based on backend records.
- Status transitions must be controlled and documented.
- Provide confirmation only after server/payment state supports it.

### FR-16 Gifting (optional milestone)
- Gift message.
- Gift packaging option only if supported by fulfillment.
- Recipient/occasion selection if appropriate.
- Transparent pricing and availability.

### FR-17 Enquiry/appointment (optional milestone)
- Contact/appointment form with validation.
- Store or deliver enquiry securely.
- Show confirmation and error state.
- Optional WhatsApp link.
- Avoid exposing private enquiry data.

### FR-18 Editorial content
- Bridal landing section/page.
- Heritage and craftsmanship storytelling may be sections on Explore/home rather than navbar entries.
- Gifting and curated editorial sections.
- Content should be accurate, sourced and licensed.

### FR-19 Customer support pages
- FAQ.
- Contact.
- Shipping and delivery.
- Returns/exchanges.
- Jewellery care.
- Privacy policy.
- Terms.
- Policies must reflect the actual business, not generic promises.

## 5. Non-functional requirements

### NFR-01 Responsive
- Layout must work at narrow mobile widths, tablet, laptop and wide desktop.
- No unintended horizontal overflow.
- Use responsive image sources/crops.
- Test touch targets and mobile navigation.

### NFR-02 Accessibility
- Semantic HTML.
- Keyboard access.
- Visible focus.
- Text/background contrast.
- Alt text for meaningful images.
- Labels for controls.
- Reduced-motion support.
- Avoid relying solely on colour.

### NFR-03 Performance
- Optimize image size and formats.
- Lazy-load below-fold images.
- Avoid excessive animation and large assets.
- Avoid loading 3D assets unless needed.
- Test Core Web Vitals or comparable performance metrics.

### NFR-04 Security
- Validate and sanitize input.
- Secure password hashing.
- Secure cookie configuration where used.
- Rate-limit sensitive endpoints.
- Protect against common injection/XSS/CSRF risks as appropriate.
- Do not expose secrets or private data.
- Payment verification is server-side.
- Restrict database/network access.

### NFR-05 Reliability
- Handle loading, empty, success and error states.
- Validate stock and prices on backend.
- Prevent duplicate orders.
- Provide meaningful error messages without leaking internals.

### NFR-06 Maintainability
- Separate frontend/backend.
- Use modular routes/controllers/services/models.
- Consistent naming.
- Reusable UI components.
- Document APIs and environment configuration.
- Use Git commits and task milestones.

### NFR-07 Data integrity
- Define validation and indexes.
- Use transactions where necessary for order/stock workflows.
- Store only necessary customer information.
- Avoid retaining sensitive information unnecessarily.

## 6. Acceptance criteria

A milestone is accepted when:
- Its intended behavior works on desktop and mobile.
- Loading, empty and failure states exist.
- Inputs and server data are validated.
- The feature is tested manually and, where appropriate, automatically.
- No sensitive secrets are committed.
- Documentation and task status are updated.
- The user can explain the implementation and data flow.
