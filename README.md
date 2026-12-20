# Raabta marketing site

React 19 + TypeScript + Vite, GSAP ScrollTrigger for motion, React Router for pages.
Nothing here touches the live Raabta app — all CTAs link out to the app at app.raabtachat.com (raabta.tarahutaibuilds.com still works).

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build
```

Deploying the SPA: configure the host to fall back to `index.html` for unknown paths (Vercel/Netlify do this with a rewrite).

## Where things live

| What | File |
|---|---|
| Links, plan prices, limits, message rates | `src/lib/site.ts` — change figures here only |
| Homepage scroll story — "The journey of a hello" (copy, forms, timeline) | `src/components/Story.tsx` + `src/journey.css` |
| Illustrative product UI (inbox, campaign, booking, automation) | `src/components/Mocks.tsx` |
| Nav, footer, final CTA, logo | `src/components/Chrome.tsx` |
| Pages | `src/pages/*.tsx` |
| Design tokens + all styles | `src/index.css` (`:root` at the top) |

**Story — the journey of a hello:** one object (`.jy-obj`) travels through the homepage and changes form:
hello bubble → shared inbox → booking calendar → reminder & follow-up → a tile in the workspace → the closing
line "Every conversation can go somewhere." Each form is a small component in `Story.tsx` (`FormHello`,
`FormInbox`, …), and its size is in `SIZE`. The timeline is split into commented blocks (`0 → 1`, `1 → 2` …).
The pinned version runs at ≥900×640 with motion allowed. Otherwise the same stages render as stacked
sections (mobile and `prefers-reduced-motion`). The CSS default is the finished state, so content always shows.

## Needs confirmation before launch

- **Logo**: using the PNG wordmarks from the live site (`public/brand/`). Supply an SVG master if available.
- **Analytics**: not described on the live site; the Product page marks its scope "to confirm".
- **Trial's 50 AI replies**: only on the live pricing page, not the signup page or homepage (flagged on Pricing).
- **Starter AI** "on your own Anthropic key": flagged for wording.
- **22 ready templates**: from the live homepage; confirm the count is current.
- **Privacy wording**: privacy says "we never see … contacts" while the homepage mentions numbers synced from a phone.
- All chats, names and campaign figures in product visuals are invented and labelled illustrative.

## Australian site (`/au`)

The same pages are served at `/au`, `/au/product`, `/au/solutions`, `/au/pricing` and `/au/about`, in Australian English and AUD.

| What | File |
|---|---|
| Region settings: AUD prices, GST, message rates, hero copy, AI languages, demo names | `src/lib/region.tsx` (`AU`) |
| Australian wording for shared sentences (feature list, partner film) | `src/lib/region.tsx` (`AU_COPY`) |
| Australian industries | `src/pages/Solutions.tsx` (`SOLUTIONS_AU`) |
| Australian FAQ | `src/lib/faq.ts` (`FAQ_AU`) |
| Titles, descriptions, hreflang | `src/seo.json` + `scripts/prerender-meta.mjs` |
| Geo redirect | `vercel.json` |

**Location:** on Vercel, a visitor from Australia (`x-vercel-ip-country: AU`) who opens `/` or a page like `/pricing`
is sent to the `/au` version (temporary redirect). Choosing a country in the footer sets a `region` cookie, and after
that the redirect leaves them alone. Search engines get `hreflang` links (en-IN, en-AU, x-default) on every page and in
the sitemap. The redirect only runs on Vercel, not in `npm run dev`.

**Pilot mode (current):** `AU.pilot = true` in `src/lib/region.tsx`. While it's on, the Australian pages show no
prices or self-serve trial: every "Start free trial" becomes "Book a call" (`cta` settings), plans read
"AUD pricing confirmed on your call", and the rate table and estimator are hidden. Health, NDIS and children's
services are left out of the AU industries until a privacy review. Set `pilot: false` once the items below are done.

**Analytics:** Vercel Web Analytics (`src/components/Cta.tsx`) records page views and a `cta` event for every
trial / book-a-call click, tagged with region and position. Turn it on in the Vercel project (Analytics → Enable).

**Confirm before launch (AU):**

- **AUD plan prices** (A$39 / A$89 / A$179 a month, yearly = 10 months) are proposals, not converted rupees.
- **GST:** prices are shown GST-inclusive, as Australian Consumer Law expects. Confirm whether TARAHUT is registered for
  Australian GST, or whether sales are B2B to GST-registered businesses, and that tax invoices can show GST.
- **Message rates** (A$0.13 promotion, A$0.04 utility/authentication/service) are Meta's Australian rates + 15%,
  estimated. Check them against Meta's current rate card.
- **Payments:** Razorpay doesn't take Australian merchants. The AU copy says "by card" and "payment links" without
  naming a provider. Deposits for AU businesses need a provider such as Stripe.
- **Scheduling:** the app schedules campaigns in India time. The AU copy leaves out the time zone; the app needs
  Australian time zones before AU launch.
- **Privacy:** policies are written for India's DPDP Act. An Australian Privacy Act / APP statement is needed, and data
  is hosted in AWS Mumbai (shown on About).
- **Done-for-you setup** A$149 and the partner apps' (LoyaltyFold, TheQRLinks) Australian pricing.
- **AI languages** listed for AU (Mandarin, Vietnamese, Arabic) assume the assistant replies in any language.
