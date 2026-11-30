# Design System — Devshree Jewellers

## 1. Design identity

**Royal Indian Heritage × Modern Luxury**

The visual language should be cinematic, elegant, editorial, culturally inspired and modern. The site should not feel like a generic template, fantasy-game interface or AI-generated campaign.

## 2. Color palette

| Token | Hex | Role |
|---|---|---|
| Deep Emerald | `#153B32` | Main hero, footer, primary dark surface |
| Warm Ivory | `#F5F0E7` | Main light surface, product pages |
| Champagne Gold | `#D9C7A2` | Accent, fine rules, selected details |
| Royal Burgundy | `#5A2332` | Bridal/special editorial |
| Dark Brown | `#3B2923` | Text on light surfaces |
| Soft Sand | `#E8DED0` | Secondary surface/card background |

### Usage
- Emerald: hero, footer, premium banners and occasional primary buttons.
- Ivory: product browsing, content surfaces, checkout and form backgrounds.
- Gold: accent only; thin lines, details, icons, small labels and decorative glints.
- Burgundy: occasional bridal section or sign-in editorial accent.
- Brown: body/headline text on light backgrounds.
- Sand: subtle background alternation.

Do not use all palette colors in every section. Establish hierarchy and contrast. Confirm text contrast for every pairing.

## 3. Typography

### Primary heading font
**Cormorant Garamond**
- Editorial hero titles.
- Section headings.
- Collection titles.
- Selected quote/story text.
- Avoid excessive use for UI labels.

### UI/body font
**DM Sans**
- Navigation.
- Body copy.
- Product details.
- Buttons.
- Form controls.
- Labels and metadata.

### Typography hierarchy (starting values; adjust responsively)
| Role | Font | Desktop guidance |
|---|---|---|
| Hero heading | Cormorant Garamond | ~64–96 px; clamp responsively |
| Section heading | Cormorant Garamond | ~40–64 px |
| Editorial subheading | Cormorant Garamond | ~28–40 px |
| Body | DM Sans | ~15–18 px |
| Product name | DM Sans | ~16–20 px |
| Navigation | DM Sans | ~12–14 px |
| Button | DM Sans | ~12–14 px; modest tracking |
| Eyebrow/label | DM Sans | ~10–13 px, uppercase, tracked |

Do not hard-code large font sizes without responsive scaling. Prefer CSS `clamp()` and a clear type scale.

## 4. Photography and assets

### Image standard
- Prefer authentic, real photography, licensed images, or owned product/campaign photography.
- Images should look natural and professionally photographed.
- Prefer natural textures, lighting, realistic reflections and genuine fabric/architecture.
- Avoid obvious AI-generated faces, distorted hands, fake jewellery, plastic skin, synthetic gold and unnatural reflections.
- Do not stretch images.
- Use the correct aspect ratio or responsive crop.
- Maintain asset licensing records where required.

### Image sources
Use owned images or appropriately licensed sources. Possible sources for backgrounds/editorial assets include Unsplash, Pexels and Wikimedia Commons; verify the license and usage restrictions for each asset. Do not assume every image on a source is automatically permitted for every use. Product imagery should represent actual products.

### Hero image
- The provided model campaign image is the primary reference.
- It is approximately 5:4, not wide landscape.
- Hero should be image-led/full-screen or near-full-screen.
- Text must sit in a safe, dark area and not obscure face or jewellery.
- Use a carefully chosen crop for desktop and a separate crop/image for mobile if needed.
- Never stretch to fill.
- A wider version is preferable for ultra-wide desktop.

## 5. Layout

- Editorial whitespace.
- Consistent max-width and grid system.
- Responsive gutters.
- Avoid clutter and unnecessary decorative borders.
- Product pages prioritize product information and purchase usability.
- Hero and brand-story sections may be immersive.
- Shopping pages should be clean and easy to navigate.

Starting spacing scale (adjust during implementation): 4, 8, 12, 16, 24, 32, 48, 64, 80, 120 px. Use consistent tokens rather than arbitrary spacing.

## 6. Navbar

Suggested customer navbar:
- Home
- Collections
- Bridal
- Explore

Utilities:
- Search
- Wishlist
- Shopping bag
- Sign In / Account

Confirmed exclusions from navbar:
- No separate Jewellery item.
- No Our Story item.
- No Craftsmanship item.
- No Admin item.

Style:
- Transparent or low-contrast overlay on hero where legible.
- Elegant logo/brand name.
- Gold accents, not gold-heavy fill.
- Mobile collapses to accessible menu.
- Sticky behavior only if it supports usability.
- Ensure icons have accessible labels.

## 7. Intro animation

### Scene
- Warm Ivory background.
- Small closed jewellery box centered.
- Clear arrow/invitation to open.
- Click/tap interaction.

### Sequence
1. Visitor sees the box and invitation.
2. Interaction starts the animation.
3. Box opens slowly.
4. A small number of gold glimmers appear.
5. Fine horizontal gold line expands.
6. Ring emerges and grows as a transition.
7. The transition reveals the emerald homepage.

### Rules
- Provide Skip.
- Avoid excessive waiting.
- No autoplay sound.
- Respect reduced-motion.
- Don't replay unnecessarily.
- Mobile performance must be tested.
- Do not use animation to block navigation or accessibility.

## 8. Homepage hero

- Deep Emerald theme.
- Image-led, no split-screen left-text/right-image layout.
- Floating/editorial text over safe area of hero image.
- Suggested eyebrow: `DEVSHREE · THE ROYAL EDIT`.
- Suggested heading: `Where Heritage Becomes an Heirloom.`
- Suggested supporting copy: `Discover the art of timeless Indian jewellery.`
- CTA: `Discover the Collection`.
- Subtle gold glimmers.
- Small scroll indicator.
- Avoid covering face, necklace or earrings.
- Keep copy short.

## 9. Section design

Suggested homepage order:
1. Hero.
2. Shop by collection/category.
3. Heritage editorial/story.
4. Signature products.
5. Bridal chapter.
6. Craftsmanship editorial (section, not navbar item).
7. Jewellery Finder.
8. Gifting.
9. Enquiry/appointment (if supported).
10. Footer.

The sequence may be refined after reviewing assets and user testing.

## 10. Animation guidelines

Use GSAP + ScrollTrigger for coordinated scroll sequences and the signature transition. Framer Motion may be used for isolated UI interaction if necessary, but avoid overlapping responsibilities.

- Hero: subtle image movement, short text reveal.
- Gold-line transition: brief glimmer.
- Collection tiles: staggered reveal, small hover scale.
- Heritage: image pin with staged text only where performance and mobile behavior remain appropriate.
- Product cards: small hover effect.
- Bridal: restrained reveal.
- Footer: simple entrance.

Avoid:
- Constant sparkles.
- Excessive parallax.
- Scroll hijacking.
- Animations that delay shopping.
- Heavy motion on mobile.
- Fake 360 rotation.

## 11. Buttons and interaction

- Clear primary and secondary hierarchy.
- Primary action must be visible and readable.
- Use consistent padding and radius.
- Gold outline/underline may be used as accent.
- Hover is not the only indication of interactivity.
- Mobile actions must work by touch.
- Include disabled, loading and error states.

## 12. Product card

Display:
- Product image.
- Product name.
- Accurate price.
- Wishlist control.
- Availability if verified.
- Link to product detail.

Interaction:
- Subtle image zoom.
- Optional second image on hover if available.
- Avoid overly elaborate animation.
- On mobile, no hover-only functionality.

## 13. Responsive behavior

### Mobile
- Prioritize vertical composition.
- Consider portrait crop.
- Use compact navbar/menu.
- Reduce particles and pinned scroll sections.
- Use touch-friendly controls.
- Prevent horizontal overflow.
- Text should not cover important image details.
- 360 viewer should have simple touch controls and fallback.

### Tablet
- Use adaptable grid counts and image crop.
- Avoid desktop-only hover assumptions.

### Desktop
- Use larger editorial spaces.
- Full-screen hero where image crop supports it.
- Maintain readable line lengths.

## 14. Accessibility

- Use semantic HTML.
- Keyboard access.
- Visible focus.
- Alt text.
- Contrast.
- Reduced motion.
- Form labels.
- Screen-reader descriptions for icons.
- No important information communicated only by animation/color.

## 15. Design QA checklist

- [ ] Palette consistent.
- [ ] Font hierarchy consistent.
- [ ] No obvious AI-looking or unlicensed imagery.
- [ ] Hero crop protects jewellery and text.
- [ ] Gold accents restrained.
- [ ] Navbar items match confirmed scope.
- [ ] Mobile layout reviewed.
- [ ] Reduced motion works.
- [ ] Keyboard navigation works.
- [ ] No overflow or illegible overlays.
