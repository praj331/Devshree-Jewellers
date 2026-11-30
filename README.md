# Devshree Jewellers

> **Brand direction:** Royal Indian Heritage × Modern Luxury  
> **Tagline direction:** Where Heritage Becomes an Heirloom.  
> **Project type:** Customer-facing full-stack jewellery e-commerce experience  
> **Repository layout:** Separate `frontend/` and `backend/` applications

## 1. Project vision

Devshree Jewellers is a premium, customer-facing jewellery e-commerce website inspired by Indian royal heritage and designed with a contemporary luxury sensibility. The experience should combine cinematic brand storytelling, elegant visual design, discoverable collections, clear product information, and reliable shopping functionality.

This project is not intended to be a generic e-commerce template. Its distinguishing experience is a deliberate entrance animation, an editorial homepage, restrained gold details, heritage storytelling, and an easy-to-use shopping journey.

## 2. Confirmed creative direction

- Royal Indian heritage blended with modern luxury.
- Deep Emerald, Warm Ivory, Champagne Gold, Royal Burgundy, Dark Brown and Soft Sand palette.
- Cormorant Garamond for editorial headings; DM Sans for UI and body copy.
- Authentic, natural-looking photography. Avoid imagery that looks obviously AI-generated, distorted or synthetic.
- Subtle golden glimmers, not dense or constant particle effects.
- Responsive design for desktop, tablet and mobile.
- Separate frontend and backend directories.
- Customer-facing website only; no admin dashboard is in the confirmed scope.
- Local MongoDB Community Server for development is the preferred database approach while free cloud database capacity is unavailable.
- Do not assume free cloud hosting of a production MongoDB database. Production deployment must use a database accessible to the deployed backend and whose pricing/terms are verified before use.

## 3. Main experience

### Intro
An ivory screen shows a small, closed jewellery box centered on the page, with a subtle arrow or invitation to interact. On click/tap, the box opens slowly, delicate golden glimmers appear, a fine horizontal gold line expands, and a ring emerges and grows as a transition into the emerald homepage. Include a skip control, a reduced-motion alternative and a sensible first-visit/return-visit policy. Do not force repeated long animations.

### Homepage hero
Use the supplied emerald editorial jewellery/model image as the primary visual reference. The hero is full-screen or near-full-screen, image-led, with text placed in a safe dark area of the image—not a split-screen image/text layout. Avoid covering the model's face or jewellery. The supplied reference is approximately 5:4, not wide; use appropriate desktop and mobile crops or licensed/owned alternate aspect-ratio versions rather than stretching it.

Suggested hero copy:
- Eyebrow: **DEVSHREE · THE ROYAL EDIT**
- Headline: **Where Heritage Becomes an Heirloom.**
- Supporting line: **Discover the art of timeless Indian jewellery.**
- CTA: **Discover the Collection**

The copy is a direction, not locked final copy; keep it concise and editorial.

## 4. Confirmed navigation direction

Customer-facing navigation should be minimal. Do not add separate **Jewellery**, **Our Story**, or **Craftsmanship** navbar items. Do not add an admin entry.

Suggested navigation:
- Home
- Collections
- Bridal
- Explore

Utility actions:
- Search
- Wishlist
- Shopping bag
- Sign In / Account

The final navbar labels and route behavior should be documented and validated before implementation.

## 5. Suggested page inventory

- Home
- Collections listing
- Collection detail
- Product listing/search results
- Product detail
- Bridal landing/bridal collection
- Explore (curated discovery/heritage-oriented content; exact content to be finalized)
- Jewellery Finder
- Wishlist
- Cart
- Checkout
- Order confirmation
- Customer sign-in
- Customer registration
- Password reset (if supported)
- Customer profile
- Saved addresses
- Order history
- Order details/status
- Appointment/enquiry page (if implemented)
- Contact/help
- FAQ and policy pages

## 6. Core customer features

- Product browsing and curated collections.
- Search and filters, with sorting.
- Product details, verified specifications and images.
- Wishlist.
- Cart with quantity changes and validation.
- Customer registration, sign-in, sign-out and account management.
- Address management.
- Checkout and payment integration, subject to gateway setup and testing.
- Order confirmation and order history.
- Order status display using real order data.
- Responsive navigation and layouts.
- Customer enquiries or consultation requests, if implemented.
- Gift options, if supported by fulfillment.
- Product care, shipping, returns and FAQ content.

## 7. Signature/standout features

- Interactive jewellery-box intro with ring transition.
- Signature gold-line transition.
- Editorial scroll storytelling with restrained GSAP animation.
- Rule-based Jewellery Finder (occasion, jewellery type, style and budget; matching products are determined from database filters, not presented as AI).
- Real 360-degree viewer for selected products only, using an actual 360 image sequence or suitable 3D model.
- Wishlist and optional personal collection boards, if prioritized.
- Bridal chapter with ceremony/occasion-based browsing.
- Craftsmanship and heritage editorial sections.
- Gifting content and gift message/packaging only when supported.
- Appointment/enquiry form, optionally with WhatsApp handoff.

## 8. Technology direction

### Frontend
- React
- Vite
- JavaScript (use TypeScript only if deliberately chosen later)
- Tailwind CSS
- React Router
- GSAP + ScrollTrigger for signature animation and scroll storytelling
- Framer Motion only if it adds distinct value; avoid duplicating animation responsibilities
- React Three Fiber/Three.js for selected 3D or 360-degree experiences, not every section
- Lucide React for icons

### Backend
- Node.js
- Express.js
- Mongoose
- Authentication using a carefully implemented session/JWT approach; secure, HTTP-only cookies are preferred for browser sessions where applicable
- bcrypt/bcrypt-compatible password hashing
- Validation library to be selected and used consistently
- Multer only if backend upload handling is required; prefer direct managed image upload patterns where appropriate

### Database and image storage
- MongoDB Community Server for local development
- MongoDB Compass as a graphical database inspection/management tool (Compass is not the database server)
- Cloudinary or another verified image-storage provider for image assets; database records store URLs and metadata, not large image binaries
- Never store secrets in source code or Git

### Payments and integrations
- Razorpay is a possible payment gateway, subject to account eligibility, configuration and testing
- WhatsApp contact link or approved integration for enquiries
- Payment is not considered production-ready until payment verification, webhook handling and order-state logic are tested

## 9. Repository layout

```text
Devshree-Jewellers/
├── frontend/
├── backend/
├── README.md
├── PROJECT_REQUIREMENTS.md
├── DESIGN_SYSTEM.md
├── ARCHITECTURE.md
├── DATABASE_SCHEMA.md
├── API_DOCUMENTATION.md
├── USER_FLOWS.md
├── TASKS.md
├── DEPLOYMENT.md
├── .gitignore
└── .env.example
```

## 10. Development setup (planned)

Prerequisites:
- Node.js LTS
- npm
- MongoDB Community Server installed and running locally
- MongoDB Compass (optional GUI)
- Git

The exact installation commands and environment variable names will be added once the application scaffolding and scripts are created. Do not copy real secrets into `.env.example`.

## 11. Development principles

- Build in milestones; do not ask an AI coding tool to generate the entire application in one pass.
- Keep frontend and backend independent and communicate through HTTP APIs.
- Do not introduce additional frameworks or libraries without a clear reason.
- Use real data for products and operational claims; mark demo content as demo.
- Do not invent certification, hallmark, material, weight, stone, stock, shipping, price or review claims.
- Use genuine or appropriately licensed images and track asset provenance.
- Keep animation purposeful, lightweight and accessible.
- Support keyboard navigation, contrast, reduced motion and responsive layouts.
- Explain and understand code rather than accepting large unreviewed code dumps.
- Do not commit `.env`, credentials, private keys, database dumps or customer data.

## 12. Status

This README describes the planned project. It is not a claim that every listed feature is already implemented. Update the status, screenshots, commands, deployment URLs and tested integrations as development progresses.
