# Database Schema — Devshree Jewellers

## 1. Principles

- MongoDB stores structured product, customer and transaction data.
- Mongoose provides schema definitions, casting and validation.
- Database is accessed by backend only.
- Store image URLs/metadata; avoid storing large image binaries in documents.
- Do not store unnecessary personal information.
- Product specifications, certifications, hallmark claims, weight and prices must be verified.
- Schema is a proposed design; finalize after product and business rules are confirmed.

## 2. Planned collections

| Collection | Purpose | Milestone |
|---|---|---|
| `users` | Customer identity/profile | Auth |
| `addresses` or embedded user addresses | Delivery addresses | Account/checkout |
| `products` | Product catalogue | Catalogue |
| `collections` | Curated collections | Catalogue |
| `categories` | Product categories | Catalogue |
| `wishlists` | Saved products | Wishlist |
| `carts` or cart embedded in user | Cart state | Cart |
| `orders` | Order snapshots and lifecycle | Checkout |
| `payments` | Payment status/provider reference | Payment |
| `enquiries` | Contact/appointment requests | Optional |
| `newsletterSubscribers` | Newsletter subscription | Optional |

Use either embedded or separate documents according to expected size, access patterns and data integrity needs; don't create collections mechanically.

## 3. User model (proposed)

```js
{
  _id: ObjectId,
  name: String,              // validated
  email: String,             // normalized, unique index
  passwordHash: String,       // never returned to client
  phone: String,              // optional, validated
  wishlist: [ObjectId],       // optional approach; separate model may be used
  createdAt: Date,
  updatedAt: Date
}
```

- Unique normalized email.
- Password hash only.
- Profile fields should be minimized.
- Account deletion/data retention behavior must be defined.

## 4. Address model (proposed)

Embedded in user or separate collection:
- Full name.
- Phone.
- Address line(s).
- City.
- State.
- Postal code.
- Country.
- Optional label.
- Default-address flag.

Validate required fields and delivery eligibility. Do not expose all addresses to other customers.

## 5. Product model (proposed)

```js
{
  _id: ObjectId,
  slug: String,
  name: String,
  shortDescription: String,
  description: String,
  categoryId: ObjectId,
  collectionIds: [ObjectId],
  images: [{
    url: String,
    alt: String,
    order: Number
  }],
  price: Number,
  currency: String,           // e.g. INR
  availability: String,       // controlled enum
  stockQuantity: Number,
  metal: String,              // only verified data
  jewelleryType: String,
  occasionTags: [String],
  styleTags: [String],
  specifications: Object,      // validated fields, not arbitrary claims
  sizes: [String],
  isFeatured: Boolean,
  isBridal: Boolean,
  viewer360: Object,           // optional sequence/model metadata
  createdAt: Date,
  updatedAt: Date
}
```

- Unique slug.
- Validate price, stock and controlled fields.
- Do not allow arbitrary client changes to price/stock.
- Ensure product image content accurately represents the product.
- Specification schema may be made more explicit after catalogue requirements are decided.
- Avoid inventing weight, purity, hallmark, gemstone or certificate data.

## 6. Collection model (proposed)

```js
{
  _id: ObjectId,
  slug: String,
  name: String,
  description: String,
  image: { url: String, alt: String },
  productIds: [ObjectId],
  isFeatured: Boolean,
  sortOrder: Number,
  createdAt: Date,
  updatedAt: Date
}
```

Collections may be editorial (curated IDs) or query-driven. Confirm strategy before implementation.

## 7. Category model (proposed)

```js
{
  _id: ObjectId,
  slug: String,
  name: String,
  description: String,
  image: { url: String, alt: String },
  sortOrder: Number
}
```

Use a controlled taxonomy such as necklaces, earrings, rings, bangles, bracelets and other agreed categories. Taxonomy is not final until catalogue needs are confirmed.

## 8. Wishlist model (proposed)

Option A: embedded product references in user document for small/simple wishlist.

Option B:
```js
{
  _id: ObjectId,
  userId: ObjectId,
  productIds: [ObjectId],
  updatedAt: Date
}
```

- Enforce user ownership.
- Avoid duplicates.
- Handle deleted/unavailable products gracefully.

## 9. Cart model (proposed)

```js
{
  _id: ObjectId,
  userId: ObjectId,           // nullable for guest cart if supported
  items: [{
    productId: ObjectId,
    variantId: String,        // optional
    quantity: Number
  }],
  updatedAt: Date
}
```

- Prices should be recalculated from authoritative backend product data at checkout.
- Guest-cart persistence policy is pending.
- Validate quantity and stock.
- Handle product deletion or price/stock changes.

## 10. Order model (proposed)

```js
{
  _id: ObjectId,
  userId: ObjectId,
  items: [{
    productId: ObjectId,
    productNameSnapshot: String,
    imageSnapshot: String,
    unitPriceSnapshot: Number,
    quantity: Number,
    variantSnapshot: Object
  }],
  shippingAddressSnapshot: Object,
  subtotal: Number,
  shippingCharge: Number,
  discount: Number,
  total: Number,
  currency: String,
  orderStatus: String,
  paymentStatus: String,
  paymentId: ObjectId,
  createdAt: Date,
  updatedAt: Date
}
```

- Store snapshots so order records remain meaningful if product information changes.
- Validate totals on server.
- Define order status transitions.
- Use transactions/atomic operations where appropriate.
- Do not expose another customer's order.

Suggested statuses (must be finalized):
`pending_payment`, `confirmed`, `processing`, `shipped`, `delivered`, `cancelled`, `refund_pending`, `refunded`.

## 11. Payment model (proposed)

```js
{
  _id: ObjectId,
  orderId: ObjectId,
  provider: String,
  providerOrderId: String,
  providerPaymentId: String,
  amount: Number,
  currency: String,
  status: String,
  verifiedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

- Never store card details.
- Verify provider signatures/webhooks.
- Idempotently process webhook events.
- Payment status is backend-authoritative.

## 12. Enquiry model (optional)

- Name.
- Email.
- Phone (optional).
- Enquiry type.
- Message.
- Preferred date/time (for appointments, if applicable).
- Status.
- Created timestamp.

Use access controls and retention policies. Avoid exposing enquiry records publicly.

## 13. Newsletter model (optional)

- Normalized email.
- Consent timestamp.
- Subscription status.
- Unsubscribe token/status as needed.
- Created/updated timestamps.

## 14. Indexes (initial proposals)

- Users: unique normalized email.
- Products: unique slug; category; price; availability; relevant tags.
- Collections: unique slug.
- Orders: userId + createdAt.
- Payments: provider event/reference uniqueness where needed.
- Wishlist/cart: userId uniqueness where appropriate.

Do not create every index without measuring queries. Review indexes and database size.

## 15. Relationships

- User → addresses, wishlist, cart and orders.
- Product → category, collections and media.
- Collection → products.
- Order → user, product snapshots, address snapshot and payment.
- Payment → order.
- Enquiry → customer/contact data (not necessarily account).

## 16. Data rules

- Prices and stock are server-authoritative.
- Validate all IDs and request values.
- Handle deleted products and stale cart items.
- Use normalized email.
- Do not expose password hashes or private account fields.
- Do not store real customer data in test fixtures.
- Seed data must be clearly labelled and not misrepresented.
