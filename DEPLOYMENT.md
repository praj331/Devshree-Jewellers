# Deployment — Devshree Jewellers

> Deployment plan. Verify hosting prices, free-tier availability, eligibility, quotas and service terms before selecting a provider. This document does not promise that any service is free.

## 1. Deployment topology

- Frontend: static React build on a selected frontend host.
- Backend: Node/Express API on a selected backend host.
- Database: cloud-accessible MongoDB deployment or appropriately hosted/self-managed MongoDB instance.
- Images: configured image-storage provider.
- Payments: selected payment provider, with verified production credentials and webhook configuration.

The frontend and backend are separate services. The deployed backend must be able to reach the database; a local database on a laptop is not a production database for a public site.

## 2. Local development vs production

### Local
- MongoDB Community Server running on the developer computer.
- Backend connects to local MongoDB.
- Frontend connects to local API.
- Use test data only.

### Production
- Database accessible securely from deployed backend.
- Do not expose database publicly without appropriate restrictions.
- Use HTTPS.
- Configure secrets only in host environment settings.
- Review cost and terms before deploying.

## 3. Environment variables (example names only)

Frontend `.env`:
```text
VITE_API_BASE_URL=
```

Backend `.env`:
```text
PORT=
NODE_ENV=
MONGODB_URI=
FRONTEND_URL=
SESSION_SECRET=
JWT_SECRET=
IMAGE_PROVIDER_NAME=
IMAGE_PROVIDER_KEY=
IMAGE_PROVIDER_SECRET=
PAYMENT_KEY_ID=
PAYMENT_KEY_SECRET=
PAYMENT_WEBHOOK_SECRET=
```

Only variables needed for the selected integrations should be used. Never commit actual secret values. `.env.example` must contain blank/example placeholders, not secrets.

## 4. Database deployment checklist

- [ ] Select database host.
- [ ] Verify pricing, storage limits and service terms.
- [ ] Restrict network access.
- [ ] Use strong credentials.
- [ ] Configure backups where available.
- [ ] Verify connection from backend.
- [ ] Avoid exposing connection string.
- [ ] Test database recovery approach.
- [ ] Review indexes and storage.
- [ ] Keep production and development databases separate.

## 5. Backend deployment checklist

- [ ] Build/run command verified.
- [ ] Environment variables configured.
- [ ] Production database URI configured.
- [ ] CORS allowlist configured.
- [ ] HTTPS.
- [ ] Health endpoint.
- [ ] Logging and error handling.
- [ ] Rate limiting.
- [ ] Secrets not logged.
- [ ] Webhook route configured as required.
- [ ] Test authentication and checkout.
- [ ] Verify only required ports/services exposed.

## 6. Frontend deployment checklist

- [ ] Production build succeeds.
- [ ] API base URL configured.
- [ ] SPA route fallback configured.
- [ ] HTTPS.
- [ ] Image loading optimized.
- [ ] No secret values in build.
- [ ] Responsive QA.
- [ ] Accessibility QA.
- [ ] Check all navigation links and forms.

## 7. Payment deployment checklist

- [ ] Test mode completed.
- [ ] Production account eligibility/configuration confirmed.
- [ ] Server-side signature verification.
- [ ] Webhooks configured and verified.
- [ ] Idempotency tested.
- [ ] Failure/pending/duplicate scenarios tested.
- [ ] No card data stored.
- [ ] Order state reconciled against provider.
- [ ] Customer messaging accurate.

## 8. Image deployment

- [ ] Image provider account and current limits checked.
- [ ] Upload strategy configured.
- [ ] Secrets remain backend-side.
- [ ] Asset licensing documented.
- [ ] Image transformations and responsive sizes configured where possible.
- [ ] Alt text added.
- [ ] Product image accuracy reviewed.

## 9. Post-deployment testing

- [ ] Homepage and intro.
- [ ] Navbar and mobile menu.
- [ ] Collections.
- [ ] Search and filters.
- [ ] Product detail.
- [ ] Wishlist.
- [ ] Cart.
- [ ] Registration/login/logout.
- [ ] Addresses.
- [ ] Checkout.
- [ ] Payment success/failure.
- [ ] Orders.
- [ ] Contact/enquiry.
- [ ] Responsive screens.
- [ ] Browser console and server logs.
- [ ] No secrets leaked.
- [ ] No test orders or demo content represented as real.

## 10. Rollback and maintenance

Document:
- Previous deploy version/commit.
- Rollback method.
- Database backup/recovery method.
- Payment/webhook reconciliation process.
- Contact and ownership of deployment services.

Update this file when the actual hosting configuration is known.
