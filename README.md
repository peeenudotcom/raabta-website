# Raabta marketing site

React 19 + TypeScript + Vite, GSAP ScrollTrigger for motion, React Router for pages.
Nothing here touches the live Raabta app — all CTAs link out to raabta.tarahutaibuilds.com.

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
