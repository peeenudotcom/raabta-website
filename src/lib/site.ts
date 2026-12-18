// Single source of truth for links and verified product facts.
// Every figure here was checked against https://raabta.tarahutaibuilds.com on 16 Nov 2026.
// Plan details were re-checked against the team's feature guide on 28 Nov 2026.

const APP = 'https://raabta.tarahutaibuilds.com'

export const LINKS = {
  signin: `${APP}/login`,
  trial: `${APP}/signup`,
  pricingDetails: `${APP}/pricing`,
  contact: `${APP}/contact`,
  // Raabta's own booking page, set up for demos
  demo: `${APP}/book/tarahut-ai-builds`,
  privacy: `${APP}/privacy`,
  terms: `${APP}/terms`,
  refunds: `${APP}/refunds`,
}

// TARAhut's WhatsApp number in international format, digits only (e.g. '919876543210').
// While it's empty, the "or chat with us on WhatsApp" link stays hidden.
export const DEMO_WHATSAPP = ''
export const demoChatLink = DEMO_WHATSAPP ? `https://wa.me/${DEMO_WHATSAPP}?text=DEMO` : ''

export const TRIAL = {
  days: 14,
  line: '14 days of Growth free · 500 contacts, 2 team logins, 50 AI replies · No card needed',
  aiReplies: 50,
  contacts: 500,
  logins: 2,
}

export type PlanId = 'starter' | 'growth' | 'pro'

export interface Plan {
  id: PlanId
  name: string
  for: string
  monthly: number
  yearly: number
  popular?: boolean
  limits: { label: string; value: string; review?: boolean }[]
  includes: string[]
}

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    for: 'One person running the business',
    monthly: 699,
    yearly: 6990,
    limits: [
      { label: 'Contacts', value: '2,000' },
      { label: 'Team logins', value: '2' },
      { label: 'Booking calendars', value: '1' },
      { label: 'AI replies', value: 'On your own Anthropic key' },
    ],
    includes: [
      'Broadcasts and segments',
      'Shared inbox and templates',
      'Join page and QR code',
      'Booking page, confirmations and reminders',
      'AI assistant on your own key',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    for: 'A team with several staff, in one place',
    monthly: 1499,
    yearly: 14990,
    popular: true,
    limits: [
      { label: 'Contacts', value: '10,000' },
      { label: 'Team logins', value: '5' },
      { label: 'Booking calendars', value: '5' },
      { label: 'AI replies', value: '300 a month' },
    ],
    includes: [
      'Everything in Starter',
      '300 AI replies a month included',
      'Automations, chatbot flows and manager alerts',
      'Instagram DMs and comments in the same inbox',
      'Advance payments to confirm a booking',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    for: 'Busy or multi-branch businesses',
    monthly: 2999,
    yearly: 29990,
    limits: [
      { label: 'Contacts', value: 'Unlimited' },
      { label: 'Team logins', value: 'Unlimited' },
      { label: 'Booking calendars', value: 'Unlimited' },
      { label: 'AI replies', value: '750 a month' },
    ],
    includes: [
      'Everything in Growth',
      '750 AI replies a month included',
      'Order alerts and connect-an-app API',
      'Priority support',
    ],
  },
]

export const MATRIX: { feature: string; starter: boolean | string; growth: boolean | string; pro: boolean | string }[] = [
  { feature: 'Contacts', starter: '2,000', growth: '10,000', pro: 'Unlimited' },
  { feature: 'Team logins', starter: '2', growth: '5', pro: 'Unlimited' },
  { feature: 'Booking calendars', starter: '1', growth: '5', pro: 'Unlimited' },
  { feature: 'AI replies included', starter: 'Own key', growth: '300 / mo', pro: '750 / mo' },
  { feature: 'Shared WhatsApp inbox', starter: true, growth: true, pro: true },
  { feature: 'Broadcasts, segments and templates', starter: true, growth: true, pro: true },
  { feature: 'Join page, QR code and opt-in', starter: true, growth: true, pro: true },
  { feature: 'Booking page and booking in WhatsApp', starter: true, growth: true, pro: true },
  { feature: 'Automatic confirmations and reminders', starter: true, growth: true, pro: true },
  { feature: 'AI assistant and smart follow-ups', starter: 'Own key', growth: true, pro: true },
  { feature: 'Tracked links and analytics', starter: true, growth: true, pro: true },
  { feature: 'Enquiries, quotes and payment links', starter: true, growth: true, pro: true },
  { feature: 'Enquiry board and lead timeline', starter: true, growth: true, pro: true },
  { feature: 'Today list', starter: true, growth: true, pro: true },
  { feature: 'Setup guide', starter: true, growth: true, pro: true },
  { feature: 'Automations (keywords, away, win-back…)', starter: false, growth: true, pro: true },
  { feature: 'Chatbot flows', starter: false, growth: true, pro: true },
  { feature: '“Who answers a message” settings', starter: false, growth: true, pro: true },
  { feature: 'Instagram DMs and comment offers', starter: false, growth: true, pro: true },
  { feature: 'Manager alerts', starter: false, growth: true, pro: true },
  { feature: 'Advance payments for bookings', starter: false, growth: true, pro: true },
  { feature: 'Order alerts and connect-an-app API', starter: false, growth: false, pro: true },
  { feature: 'Priority support', starter: false, growth: false, pro: true },
]

export const MESSAGE_RATES: { type: string; meta: string; price: string; note?: string }[] = [
  { type: 'Promotions', meta: 'Marketing', price: '₹0.99' },
  { type: 'Confirmations & reminders', meta: 'Utility', price: '₹0.13' },
  { type: 'One-time codes', meta: 'Authentication', price: '₹0.13' },
  { type: 'Replies inside 24 hours', meta: 'Service', price: 'First 1,000 a month free, then ₹0.13', note: 'Per WhatsApp number. Meta began charging for these on 1 Oct 2026.' },
]

export const inr = (n: number) =>
  '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: n % 1 ? 2 : 0 })
