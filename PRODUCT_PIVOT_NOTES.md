# Product Pivot Notes

Quick reference for switching this store to a different product later.

---

## 1. Where product/brand copy currently lives

| What | File | Notes |
|------|------|-------|
| Product catalog (names, prices, contents, bullets) | `lib/products.ts` | Single source of truth. All product data here. |
| Homepage Swedish copy | `components/home/HeroBanner.tsx` | H1, subheadline, CTA labels |
| Homepage pain points | `components/home/ProblemSection.tsx` | 3 cards hardcoded |
| Homepage how-it-works steps | `components/home/HowItWorks.tsx` | 3 steps hardcoded |
| Homepage before/after caption | `components/home/BeforeAfter.tsx` | 1 caption line hardcoded |
| Seeded reviews | `components/home/ReviewsSection.tsx` | 3 hardcoded review objects |
| Product accordion text | `components/product/ProductAccordion.tsx` | 4 sections, HOW_TO_USE string, material details |
| Order confirmation email | `app/api/webhook/route.ts` | Swedish text, "KLAR Starter Kit" hardcoded in subject/body |
| About page story | `app/om-oss/page.tsx` | Brand story paragraphs hardcoded |
| FAQ answers | `app/fragor-och-svar/page.tsx` | 9 questions, clothing-specific answers |
| Shipping & returns | `app/frakt-och-retur/page.tsx` | Policy text |
| OG image copy | `app/opengraph-image.tsx` | "KLAR", "Klädvårdskit", tagline hardcoded |
| Site metadata | `app/layout.tsx` | title, description |
| Brand name in footer | `components/layout/Footer.tsx` | "KLAR", org.nr placeholder, email |
| Brand name in header | `components/layout/Header.tsx` | Logo text "KLAR" |
| Announcement bar text | `components/layout/AnnouncementBar.tsx` | Shipping threshold copy |

---

## 2. Files to change when switching product

**Must change:**
- `lib/products.ts` — swap out the entire `PRODUCTS` object with new product data, names, prices, Stripe price IDs
- `components/home/HeroBanner.tsx` — new H1, subheadline, CTA
- `components/home/ProblemSection.tsx` — new pain points
- `components/home/HowItWorks.tsx` — new how-it-works steps
- `components/home/ReviewsSection.tsx` — new seeded reviews
- `components/product/ProductAccordion.tsx` — new how-to-use text, material info
- `app/om-oss/page.tsx` — new brand story
- `app/fragor-och-svar/page.tsx` — new FAQ items
- `app/api/webhook/route.ts` — update order confirmation email text
- `app/opengraph-image.tsx` — new brand name and tagline
- `app/layout.tsx` — new site title, description

**Update env vars:**
- `STRIPE_PRICE_ID_*` — new Stripe price IDs
- `EMAIL_FROM` — if using a different domain
- `NEXT_PUBLIC_SITE_URL` — if using a new domain

**Probably keep as-is:**
- `components/home/BeforeAfter.tsx` — generic before/after layout
- `components/home/UpsellGrid.tsx` — driven by product data
- `components/home/ProductShowcase.tsx` — driven by product data
- All legal pages — `integritetspolicy`, `kopvillkor`, `cookies`, `frakt-och-retur` are mostly generic; update company name only
- `app/kontakt/page.tsx` — update email address only
- `components/layout/AnnouncementBar.tsx` — update shipping threshold copy

---

## 3. Reusable parts (product-agnostic)

Everything in `components/shared/` is completely generic:
- `Button` — any button
- `StarRating` — any rating display
- `FAQAccordion` — any Q&A list
- `CountdownTimer` — any launch countdown
- `CookieBanner` — any GDPR consent

Layout shell is reusable:
- `components/layout/Header` — swap logo text/image
- `components/layout/Footer` — swap links and company info
- `components/layout/AnnouncementBar` — swap copy

Infrastructure is fully reusable:
- `app/api/checkout/route.ts` — works for any product in `lib/products.ts`
- `app/api/webhook/route.ts` — generic; only the email copy is product-specific
- `app/betalning/lyckad` and `avbruten` — generic confirmation pages
- `lib/useCheckout.ts` — generic hook
- `lib/stripe.ts`, `lib/utils.ts` — fully generic

---

## 4. Clothing-care-specific parts

These contain clothing-care language that needs rewriting for a different product:

- **ProblemSection** — "noppor", "djurhår", "ylletröja" terminology
- **HeroBanner** — "noppor, ludd och djurhår"
- **HowItWorks** — fabric shaver → borste → done flow
- **ProductAccordion** — "Hur använder man det?" with fabric shaver instructions
- **ReviewsSection** — reviews mention wool, cats, black clothes
- **FAQ page** — all 9 questions are clothing-care-specific
- **KitContents** — icon map (`shaver`/`brush`/`roller`/`pouch`) in `components/product/KitContents.tsx`

---

## 5. Fastest way to pivot

1. **Start in `lib/products.ts`** — replace the `PRODUCTS` object. This immediately fixes the product page, upsell grid, checkout, and cart button (all driven by product data).

2. **Update `app/layout.tsx`** — new title and description (10 seconds).

3. **Replace copy in bulk** — the home section components (`HeroBanner`, `ProblemSection`, `HowItWorks`, `ReviewsSection`) are small files (30–60 lines each) and contain all their copy inline. Rewrite them directly — no abstraction layer to navigate.

4. **`app/fragor-och-svar/page.tsx`** — swap the `faqs` array with new Q&A pairs.

5. **`app/om-oss/page.tsx`** — rewrite the brand story paragraphs.

6. **`app/api/webhook/route.ts`** — search for "KLAR" and update the email subject/body.

7. **`app/opengraph-image.tsx`** — update the brand name and tagline strings.

8. Create new Stripe prices in the dashboard → add `STRIPE_PRICE_ID_*` env vars → update `.env.example`.

Total estimated time for a full content pivot (keeping the same tech structure): **2–4 hours** of copy rewriting, no structural code changes needed.
