// Regions: the India site lives at /, the Australian site at /au.
// Everything that changes by country (money, tax, copy, demo names) is read from here,
// so pages and components stay the same for both.
//
// AU figures are PROPOSALS and are marked "CONFIRM". See README → "Australian site".

import { createContext, Fragment, useContext, type ReactNode } from 'react'
import { Link, useLocation, type LinkProps } from 'react-router-dom'
import { LINKS, MESSAGE_RATES, TRIAL, type PlanId } from './site'

export type RegionId = 'in' | 'au'

export interface People {
  /** The customer in the hero, demo and story */
  customer: string
  /** The staff member who answers */
  staff: string
  /** The manager who assigns */
  manager: string
  c2: string
  c3: string
  c4: string
  /** The person who fills in a form */
  lead: string
}

export interface Region {
  id: RegionId
  /** Path prefix: '' for India, '/au' for Australia */
  prefix: string
  lang: string
  name: string
  /** '₹699', 'A$39' */
  money: (n: number) => string
  /** Grouped number in the local style (India uses lakh grouping) */
  num: (n: number) => string
  symbol: string
  currency: string
  tax: { name: string; rate: number; inclusive: boolean }
  /** '+ GST' or 'inc. GST' */
  taxTag: string
  prices: Record<PlanId, { monthly: number; yearly: number }>
  rates: typeof MESSAGE_RATES
  /** Per-message prices used by the estimator and the campaign mock */
  promo: number
  utility: number
  setupFee: number
  eyebrow: string
  heroLede: string
  aiLanguages: string
  festival: string
  people: People
  /**
   * Pilot mode: no self-serve trial and no published prices. Calls to action book a call instead.
   * Australia stays in pilot mode until AUD billing, Australian terms and a privacy review are in place.
   */
  pilot: boolean
  cta: {
    /** Main button, e.g. "Start free trial" */
    primary: string
    primaryHref: string
    /** Second button, e.g. "Book a live walkthrough" */
    secondary: string
    secondaryHref: string
    /** Small line under the buttons */
    note: string
  }
}

const inrFmt = (n: number) =>
  '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: n % 1 ? 2 : 0 })
const audFmt = (n: number) =>
  'A$' + n.toLocaleString('en-AU', { maximumFractionDigits: 3, minimumFractionDigits: n % 1 ? 2 : 0 })

export const IN: Region = {
  id: 'in',
  prefix: '',
  lang: 'en-IN',
  name: 'India',
  money: inrFmt,
  num: (n) => n.toLocaleString('en-IN'),
  symbol: '₹',
  currency: 'INR',
  tax: { name: 'GST', rate: 0.18, inclusive: false },
  taxTag: '+ GST',
  prices: {
    starter: { monthly: 699, yearly: 6990 },
    growth: { monthly: 1499, yearly: 14990 },
    pro: { monthly: 2999, yearly: 29990 },
  },
  rates: MESSAGE_RATES,
  promo: 0.99,
  utility: 0.13,
  setupFee: 2999,
  eyebrow: 'Official WhatsApp Business API · Made for how India sells',
  heroLede: 'Share one inbox, send automatic reminders and see what each campaign costs before you send it.',
  aiLanguages: 'Hindi, Hinglish, Punjabi or English',
  festival: 'festive',
  people: { customer: 'Ananya', staff: 'Meera', manager: 'Arjun', c2: 'Rohit', c3: 'Kavya', c4: 'Sameer', lead: 'Aman' },
  pilot: false,
  cta: {
    primary: 'Start free trial',
    primaryHref: LINKS.trial,
    secondary: 'Book a live walkthrough',
    secondaryHref: LINKS.demo,
    note: TRIAL.line,
  },
}

export const AU: Region = {
  id: 'au',
  prefix: '/au',
  lang: 'en-AU',
  name: 'Australia',
  money: audFmt,
  num: (n) => n.toLocaleString('en-AU'),
  symbol: 'A$',
  currency: 'AUD',
  // Australian prices are shown as the total, GST included (Australian Consumer Law). CONFIRM GST registration.
  tax: { name: 'GST', rate: 0.1, inclusive: true },
  taxTag: 'inc. GST',
  // CONFIRM: proposed AUD plan prices, set against AU/global WhatsApp tools rather than converted from INR.
  prices: {
    starter: { monthly: 39, yearly: 390 },
    growth: { monthly: 89, yearly: 890 },
    pro: { monthly: 179, yearly: 1790 },
  },
  // CONFIRM against Meta's current Australian rate card (Meta's AUD marketing rate is about A$0.11; these add 15%).
  rates: [
    { type: 'Promotions', meta: 'Marketing', price: 'A$0.13' },
    { type: 'Confirmations & reminders', meta: 'Utility', price: 'A$0.04' },
    { type: 'One-time codes', meta: 'Authentication', price: 'A$0.04' },
    { type: 'Replies inside 24 hours', meta: 'Service', price: 'First 1,000 a month free, then A$0.04', note: 'Per WhatsApp number. Meta began charging for these on 1 Oct 2026.' },
  ],
  promo: 0.13,
  utility: 0.04,
  setupFee: 149,
  eyebrow: 'Official WhatsApp Business API · Made for Australian small business',
  heroLede:
    'Your customers are already on WhatsApp. Share one inbox with your team, send automatic reminders and see what each campaign costs before you send it.',
  aiLanguages: 'English, Punjabi, Hindi, Mandarin, Vietnamese, Arabic and more',
  festival: 'EOFY',
  people: { customer: 'Chloe', staff: 'Priya', manager: 'Jack', c2: 'Liam', c3: 'Harpreet', c4: 'Omar', lead: 'Sam' },
  pilot: true,
  cta: {
    primary: 'Book a call',
    primaryHref: LINKS.demo,
    secondary: 'Ask about the pilot',
    secondaryHref: LINKS.contact,
    // The booking page lists slots in India time and can't show a time zone yet
    note: 'Australian pilot · limited places · call times show in India time (Sydney is 4½–5½ hrs ahead)',
  },
}

export const REGIONS: Record<RegionId, Region> = { in: IN, au: AU }

export const regionFromPath = (pathname: string): Region =>
  pathname === '/au' || pathname.startsWith('/au/') ? AU : IN

/** The same page in the other region: /au/pricing ↔ /pricing */
export const pathIn = (pathname: string, target: Region) => {
  const bare = pathname.replace(/^\/au(?=\/|$)/, '') || '/'
  return target.prefix ? (bare === '/' ? target.prefix : target.prefix + bare) : bare
}

const Ctx = createContext<Region>(IN)

export function RegionProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const r = regionFromPath(pathname)
  // Keyed by region so pages start fresh (animations, counters) when someone switches country
  return (
    <Ctx.Provider value={r}>
      <Fragment key={r.id}>{children}</Fragment>
    </Ctx.Provider>
  )
}

export const useRegion = () => useContext(Ctx)

/** Prefixes an internal link with the current region: p('/pricing') → '/au/pricing' on the AU site. */
export function usePath() {
  const r = useRegion()
  return (to: string) => {
    if (!r.prefix) return to
    if (to === '/') return r.prefix
    if (to.startsWith('/#')) return r.prefix + to.slice(1)
    return r.prefix + to
  }
}

/** Remembers a visitor's choice, so the Vercel geo redirect leaves them alone. */
export function rememberRegion(id: RegionId) {
  document.cookie = `region=${id}; path=/; max-age=${60 * 60 * 24 * 180}; samesite=lax`
}

/* ------------------------------------------------------------------------
   Australian wording for shared copy (feature list, partner film).
   Exact-sentence swaps: anything not listed shows as written.
   ------------------------------------------------------------------------ */
const AU_COPY: Record<string, string> = {
  'Pick a date and time in India time; new joiners are included.': 'Pick a date and time to send; new joiners are included.',
  'Stops at ₹0 and restarts within about 5 minutes of a top-up.': 'Stops at A$0 and restarts within about 5 minutes of a top-up.',
  'Instagram DMs in the same inbox with the same saved replies, plus a length counter for Hindi and Punjabi.':
    'Instagram DMs in the same inbox with the same saved replies.',
  'English, Hindi, Hinglish, Punjabi and more, whatever the customer writes in.':
    'English, Punjabi, Hindi, Mandarin, Vietnamese, Arabic and more, whatever the customer writes in.',
  'English, Hindi and Hinglish': 'In the way people write',
  '₹2,999 once, free on any yearly plan.': 'Included in how we set up each Australian pilot business.',
  'Free 14-day trial': 'Set up with you',
  'Sign up yourself in minutes: everything in Growth, with 50 AI replies, 500 contacts and 2 team logins. No card.':
    'During the Australian pilot, we set up your workspace with you on a call instead of a self-serve trial.',
  'GST invoices': 'Tax invoices',
  'Add money in one tap, from ₹100 through Razorpay; charged as messages go out.':
    'Add money in one tap, by card; charged as messages go out.',
  'Prices shown with GST': 'Prices shown in AUD',
  'What you see in the app already includes GST.': 'What you see is the total you pay.',
  'Campaigns pause at ₹0 and resume after a top-up.': 'Campaigns pause at A$0 and resume after a top-up.',
  'Razorpay': 'Payment links',
  'Your own account for advances and quotes.': 'Your own payment account for deposits and quotes.',
  'Privacy, terms, refunds and a grievance contact under India’s DPDP Act, 2023.':
    'Privacy, terms and refunds policies, published openly.',
  'Send a festival offer or a double-points weekend to everyone who opted in, in one campaign.':
    'Send an EOFY offer or a double-points weekend to everyone who opted in, in one campaign.',
}

/** Australian wording for a shared sentence, or the sentence unchanged. */
export function localise(text: string, r: Region): string {
  if (r.id !== 'au') return text
  return AU_COPY[text] ?? text
}

/** A demo person's name for the current region: <Nm k="staff" /> → Meera / Priya */
export function Nm({ k }: { k: keyof People }) {
  return <>{useRegion().people[k]}</>
}

/** A demo person's initial, for avatars */
export function Ini({ k }: { k: keyof People }) {
  return <>{useRegion().people[k][0]}</>
}

/** A router link that stays inside the current region: <RLink to="/pricing"> → /au/pricing on the AU site */
export function RLink({ to, ...rest }: Omit<LinkProps, 'to'> & { to: string }) {
  const p = usePath()
  return <Link to={p(to)} {...rest} />
}
