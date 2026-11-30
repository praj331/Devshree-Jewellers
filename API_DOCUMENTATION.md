# API Documentation — Devshree Jewellers

> Proposed API contract. Endpoint names and schemas should be finalized as implementation begins. All endpoints should be versioned or otherwise kept stable.

## 1. Base

Suggested prefix: `/api/v1`

Response format should be consistent. Example success:
```json
{
  "success": true,
  "data": {},
  "message": "Optional message"
}
```

Example error:
```json
{
  "success": false,
  "message": "Human-readable error",
  "code": "VALIDATION_ERROR"
}
```

Do not expose stack traces, database internals or secrets.

## 2. Public catalogue endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/products` | List/search/filter products |
| GET | `/products/:slug` | Product details |
| GET | `/collections` | List collections |
| GET | `/collections/:slug` | Collection details |
| GET | `/categories` | Category list |
| GET | `/search` | Search catalogue (may be folded into products) |

### GET `/products` query examples
- `page`
- `limit`
- `sort`
- `category`
- `collection`
- `minPrice`
- `maxPrice`
- `occasion`
- `style`
- `availability`

Query parameters must be validated. Pagination limits must be enforced. Only supported filters should be accepted.

## 3. Customer authentication

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Register customer |
| POST | `/auth/login` | Sign in |
| POST | `/auth/logout` | Sign out |
| GET | `/auth/me` | Current customer/session |
| POST | `/auth/forgot-password` | Request reset (if implemented) |
| POST | `/auth/reset-password` | Reset with valid token (if implemented) |

- Use secure session/token handling.
- Rate-limit authentication.
- Never return password hashes.
- Avoid leaking whether an email is registered in reset flows.

## 4. Customer profile and addresses

| Method | Endpoint | Purpose |
|---|---|---|
| PATCH | `/users/me` | Update allowed profile fields |
| GET | `/users/me/addresses` | List customer's addresses |
| POST | `/users/me/addresses` | Create address |
| PATCH | `/users/me/addresses/:addressId` | Update owned address |
| DELETE | `/users/me/addresses/:addressId` | Delete owned address |

Every endpoint must enforce authentication and ownership.

## 5. Wishlist

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/wishlist` | Current wishlist |
| POST | `/wishlist/items` | Add product |
| DELETE | `/wishlist/items/:productId` | Remove product |

Validate product IDs and enforce ownership. Define guest wishlist behavior separately.

## 6. Cart

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/cart` | Get cart |
| POST | `/cart/items` | Add item |
| PATCH | `/cart/items/:itemId` | Update quantity |
| DELETE | `/cart/items/:itemId` | Remove item |
| DELETE | `/cart` | Clear cart |

Backend must validate product, quantity, stock and variant. Cart totals shown in UI are not authoritative at checkout.

## 7. Checkout and orders

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/checkout` | Validate cart and create pending checkout/order |
| GET | `/orders` | Current customer's order list |
| GET | `/orders/:orderId` | Details for owned order |

Checkout must recalculate prices, stock, shipping and discounts on the backend. Prevent duplicate submissions and enforce order ownership.

## 8. Payments

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/payments/create` | Create provider payment/order (if separate from checkout) |
| POST | `/payments/verify` | Verify payment response |
| POST | `/payments/webhook` | Receive provider events |

Payment endpoints must follow provider documentation, verify signatures, process idempotently and not trust client-side success.

## 9. Optional endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/enquiries` | Contact/appointment request |
| POST | `/newsletter` | Subscribe |
| GET | `/policies/:slug` | Policy content if backend-managed |

## 10. Validation/security requirements

- Validate path, query and body.
- Enforce authorization and ownership.
- Use rate limiting where appropriate.
- Use safe error responses.
- Set CORS for approved origin(s).
- Secure cookie/session handling.
- Protect against CSRF where applicable.
- Avoid leaking sensitive fields.
- Never trust prices, stock or payment state from frontend.
- Payment webhook must use provider verification.
- Document request/response examples once implemented.

## 11. API status and implementation tracker

Mark endpoints as planned, implemented, tested or deprecated in `TASKS.md`. This file describes the intended contract and should be updated to match the real backend.
