# User Flows — Devshree Jewellers

## 1. Intro and entry

1. Visitor lands on warm-ivory intro.
2. Sees closed jewellery box and interaction cue.
3. Clicks/taps or skips intro.
4. Box opens, glimmers and gold line animate.
5. Ring transition reveals emerald hero.
6. Visitor can navigate or scroll immediately.

Accessibility: skip, keyboard operation where feasible, reduced-motion alternate and no unnecessary repeat.

## 2. Browse collections

1. Visitor selects Collections.
2. Collections page loads.
3. Visitor opens a collection.
4. Collection products display.
5. Visitor filters/sorts if available.
6. Visitor selects product.
7. Product detail page opens.

## 3. Search

1. Visitor opens search.
2. Enters search phrase.
3. Search request is validated.
4. Results appear.
5. Visitor filters or opens a product.
6. Empty/error states provide a way to edit search.

## 4. Product detail

1. Product page loads images and verified specifications.
2. Visitor selects size/variant if available.
3. Visitor checks availability.
4. Visitor may add to wishlist or cart.
5. Product page confirms action.
6. Visitor may continue shopping or go to cart.

## 5. Jewellery Finder

1. Visitor chooses occasion.
2. Chooses type/category.
3. Chooses style.
4. Chooses budget.
5. Finder applies rule-based catalogue filters.
6. Matching products display.
7. Visitor can adjust criteria or open a product.

Do not describe this as AI-powered.

## 6. Sign-in/register

1. Visitor opens Sign In.
2. Chooses sign-in or registration.
3. Form validation provides feedback.
4. Backend authenticates.
5. Secure session is established.
6. Visitor returns to intended destination where appropriate.

## 7. Wishlist

Signed-in flow:
1. Visitor selects wishlist control.
2. Backend persists product.
3. Wishlist page displays saved products.
4. Visitor removes item or adds it to cart.

Guest flow (pending decision):
- Decide whether to support local guest wishlist or require sign-in.
- If guest state is supported, reconcile it safely after login.

## 8. Cart

1. Visitor adds product.
2. Cart displays item, variant and quantity.
3. Visitor updates/removes item.
4. Cart validates product availability.
5. Checkout button leads to checkout.
6. Cart is recalculated on server before order creation.

## 9. Checkout

1. Customer is authenticated (unless guest checkout is later chosen).
2. Customer chooses/adds address.
3. Backend validates cart and price/stock.
4. Order/payment initiation is created.
5. Payment flow is completed or remains pending/fails.
6. Backend verifies provider response/webhook.
7. Customer receives confirmation only when authoritative state supports it.
8. Order appears in account history.

## 10. Order history

1. Customer opens account/orders.
2. Backend returns only owned orders.
3. Customer selects order.
4. Details and status appear.
5. Customer can contact support if provided.

## 11. Appointment/enquiry (optional)

1. Customer opens enquiry/appointment.
2. Form requests only necessary data.
3. Customer submits.
4. Backend validates and stores/delivers enquiry.
5. Confirmation appears.
6. Contact data is protected.

## 12. Responsive and accessibility considerations

- Each flow must work on mobile.
- Touch targets and form controls are accessible.
- Keyboard focus is visible.
- Reduced-motion behavior is tested.
- Error messages are clear and actionable.
- Avoid overlay text on important image details.
