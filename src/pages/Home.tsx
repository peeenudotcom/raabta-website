import { useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { DemoChat } from '../components/Chrome'
import { Link } from 'react-router-dom'
import { faqFor } from '../lib/faq'
import Demo, { BEATS, IconBell, IconCal, IconChat, IconCheck, IconTeam } from '../components/Demo'
import { AiMock, BookingMock, CampaignMock, EcosystemMock, FormsMock, InboxMock } from '../components/Mocks'
import { gsap, ScrollTrigger, useGsap, useReveals } from '../lib/motion'
import { PLANS, TRIAL } from '../lib/site'
import { PrimaryCta, SecondaryCta } from '../components/Cta'
import { usePath, useRegion, type Region } from '../lib/region'
import '../home.css'

/* --------------------------------------------------------------------------
   Home. Section order: hero (copy + one live conversation) → split words that
   open into the click-through demo → statement → facts → feature list with
   live preview → use cases → questions → call to action.
   Every product screen is illustrative.
   -------------------------------------------------------------------------- */

const featuresFor = (r: Region) => [
  {
    title: 'AI assistant',
    text: `Answers enquiries instantly in ${r.aiLanguages}, captures the lead, and hands over to your team when needed.`,
    plan: 'Included on Growth and Pro · your own key on Starter',
    to: '/product#ai',
    mock: <AiMock />,
  },
  {
    title: 'Shared inbox',
    text: 'Every WhatsApp and Instagram chat in one place. Assign, add notes, reply with saved answers.',
    plan: 'Every plan · Instagram on Growth and Pro',
    to: '/product#inbox',
    mock: <InboxMock />,
  },
  {
    title: 'Campaigns',
    text: 'Broadcasts to opted-in contacts, with a test send, the cost shown first and a delivery report.',
    plan: 'Every plan',
    to: '/product#campaigns',
    mock: <CampaignMock />,
  },
  {
    title: 'WhatsApp Forms',
    isNew: true,
    text: 'A short form, sent as a one-tap link from the chat. Answers are saved, turned into an enquiry and sent to your team.',
    plan: 'Ready-made forms, or build your own in minutes',
    to: '/product#forms',
    mock: <FormsMock />,
  },
  {
    title: 'Bookings',
    text: 'A booking page and booking inside WhatsApp, with automatic confirmations and reminders.',
    plan: 'Every plan · advance payments on Growth and Pro',
    to: '/product#bookings',
    mock: <BookingMock />,
  },
  {
    title: 'Automations',
    text: 'Keyword replies, away messages, welcome series, win-back, chatbot flows and manager alerts.',
    plan: 'Growth and Pro',
    to: '/product#automations',
    mock: <EcosystemMock />,
  },
]


const USES = {
  in: [
    { id: 'retail', k: 'Retail & shops', line: 'Stock questions, offers and repeat customers' },
    { id: 'studios', k: 'Studios & wellness', line: 'Class bookings and reminders that fill slots' },
    { id: 'clinics', k: 'Clinics & services', line: 'Appointments that confirm themselves' },
    { id: 'coaches', k: 'Coaches & consultants', line: 'Enquiries, calls and follow-ups in one place' },
  ],
  au: [
    { id: 'trades', k: 'Tradies & home services', line: 'Quote requests, job photos and booked-in visits' },
    { id: 'studios', k: 'Hair, beauty & barbers', line: 'Bookings, deposits and reminders that cut no-shows' },
    { id: 'retail', k: 'Grocers, cafes & caterers', line: 'Orders, catering enquiries and regulars' },
    { id: 'coaches', k: 'Adult education & agents', line: 'Enquiries, calls and follow-ups in one place' },
  ],
}

/** AU only: how Raabta helps with consent. Worded as help, not a compliance guarantee. */
const AU_RULES = [
  {
    t: 'Consent on record',
    d: 'Campaigns go to people who opted in, and Raabta records when and how each person agreed, so you have the record the Spam Act 2003 expects you to keep. How you collect consent is still up to you.',
  },
  {
    t: 'An unsubscribe in every promotion',
    d: 'Every promotion carries “Reply STOP to unsubscribe”, and Raabta is built to take the person off every list as soon as they reply.',
  },
  {
    t: 'Sent from your own business',
    d: 'Every message comes from your own verified WhatsApp Business number on Meta’s official API, so customers always know who it’s from.',
  },
]

const starterId = PLANS[0].id

// Pinned demo timeline: window opens over REVEAL, then the demo plays over PLAY
const REVEAL = 1.35
const PLAY = 2.6

export default function Home() {
  const r = useRegion()
  const p = usePath()
  const FEATURES = featuresFor(r)
  const starter = { name: PLANS[0].name, monthly: r.prices[starterId].monthly }
  const wallet = { n: 15, before: '+', after: '%', label: 'on WhatsApp’s own message cost, through the Raabta wallet' }
  // Facts that hold for the region. The Australian pilot shows no prices or trial figures yet.
  const stats: { n: number; before?: string; after?: string; label: string }[] = r.pilot
    ? [
        { n: 1, label: 'WhatsApp number for your whole team' },
        { n: 5, label: 'team logins on Growth, unlimited on Pro' },
        { n: 1000, label: 'free customer-service replies a month from Meta, per number' },
        wallet,
      ]
    : [
        { n: TRIAL.days, label: 'days of Growth, free to try' },
        { n: TRIAL.aiReplies, label: 'AI replies included in the trial' },
        {
          n: starter.monthly,
          before: r.symbol,
          label: `a month for ${starter.name}, ${r.tax.inclusive ? `${r.tax.name} included` : `before ${r.tax.name}`}`,
        },
        wallet,
      ]
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [beat, setBeat] = useState<number | undefined>(undefined)
  // The scroll trigger that drives the demo, and where the demo part of it starts (0–1)
  const demoST = useRef<{ st: ScrollTrigger; open: number } | null>(null)

  const beatY = (b: number) => {
    const d = demoST.current
    if (!d) return null
    const p = d.open + ((b + 0.5) / BEATS) * (1 - d.open)
    return d.st.start + p * (d.st.end - d.st.start)
  }
  const scrollToBeat = (b: number) => {
    const y = beatY(b)
    if (y !== null) window.scrollTo({ top: y, behavior: 'smooth' })
  }
  const openDemo = (e: MouseEvent) => {
    const y = beatY(0)
    if (y === null) return // no scroll-driven demo: let the #try link work normally
    e.preventDefault()
    window.scrollTo({ top: y, behavior: 'smooth' })
    document.getElementById('demo-title')?.focus({ preventScroll: true })
  }
  useReveals(ref)

  useGsap(ref, () => {
    const mm = gsap.matchMedia()
    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        pin: '(prefers-reduced-motion: no-preference) and (min-width: 900px) and (min-height: 600px)',
        phone: '(prefers-reduced-motion: no-preference) and (max-width: 899px)',
      },
      (ctx) => {
        const { motion, pin, phone } = ctx.conditions as { motion: boolean; pin: boolean; phone: boolean }
        if (!motion) return


        // Split words open into the demo
        if (pin) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: '.h-split',
              start: 'top top',
              end: '+=400%',
              pin: true,
              scrub: 0.6,
              // After the window opens, scrolling plays the demo beat by beat
              onUpdate: (self) => {
                const open = REVEAL / (REVEAL + PLAY)
                const p = (self.progress - open) / (1 - open)
                setBeat(Math.max(0, Math.min(BEATS - 1, Math.floor(p * BEATS))))
              },
            },
          })
          demoST.current = { st: tl.scrollTrigger!, open: REVEAL / (REVEAL + PLAY) }
          tl.fromTo('.h-split .w-l', { xPercent: 0 }, { xPercent: -60, ease: 'power2.in', duration: 1 }, 0)
            .fromTo('.h-split .w-r', { xPercent: 0 }, { xPercent: 60, ease: 'power2.in', duration: 1 }, 0)
            .from('.h-strip span', { scale: 0.4, opacity: 0, stagger: 0.06, duration: 0.3 }, 0)
            .to('.h-strip', { opacity: 0, duration: 0.2 }, 0.55)
            .fromTo(
              '.h-window',
              { clipPath: 'inset(34% 48% 34% 48% round 18px)' },
              { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.inOut', duration: 1 },
              0.35,
            )
            .to('.h-split-words', { opacity: 0, duration: 0.25 }, 0.9)
            .to({}, { duration: PLAY }, REVEAL)
        }

        // Phones: hold the phone screen in place and play the demo as you scroll
        if (phone) {
          const st = ScrollTrigger.create({
            trigger: '.h-window .demo-stage',
            start: 'center center',
            end: '+=260%',
            pin: true,
            onUpdate: (self) => setBeat(Math.min(BEATS - 1, Math.floor(self.progress * BEATS))),
          })
          demoST.current = { st, open: 0 }
          setBeat(0)
        }

        // Statement: words light up as you read
        gsap.fromTo(
          '.h-big .w',
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: { trigger: '.h-big', start: 'top 80%', end: 'bottom 45%', scrub: true },
          },
        )

        // Facts count up
        gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
          const end = Number(el.dataset.count)
          const obj = { v: 0 }
          gsap.to(obj, {
            v: end,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            onUpdate: () => {
              el.textContent = r.num(Math.round(obj.v))
            },
          })
        })

        // Leaving the pinned layout hands the demo back to taps
        return () => {
          demoST.current = null
          setBeat(undefined)
        }
      },
    )
    requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => mm.revert()
  })

  return (
    <div ref={ref} className="home">
      {/* 1 · Hero */}
      <section className="h-hero" aria-labelledby="hero-title">
        <div className="wrap h-hero-top">
          <div className="h-hero-intro">
            <span className="eyebrow">
              <span className="dot" /> {r.eyebrow}
            </span>
            <h1 id="hero-title">
              Turn WhatsApp chats into <span className="voice">confirmed bookings.</span>
            </h1>
            <p className="h-hero-lede">{r.heroLede}</p>
            <div className="hero-ctas">
              <PrimaryCta where="home-hero" />
              <a className="btn btn-ghost" href="#try" onClick={openDemo}>
                Try the chat demo ↓
              </a>
            </div>
            <p className="h-hero-trial">{r.cta.note}</p>
          </div>
          <HeroChat />
        </div>

      </section>

      {/* 2 · Split words → the demo */}
      <section className="h-split" id="try" aria-label="Interactive demo">
        <p className="h-split-words" aria-hidden>
          <span className="w-l">Every hello</span>
          <span className="w-r">
            goes <span className="voice">somewhere.</span>
          </span>
        </p>
        <div className="h-strip" aria-hidden>
          <span>
            <IconChat />
          </span>
          <span>
            <IconTeam />
          </span>
          <span>
            <IconCal />
          </span>
          <span>
            <IconBell />
          </span>
        </div>
        <div className="h-window">
          <Demo embed beat={beat} onBeat={beat === undefined ? undefined : scrollToBeat} />
        </div>
      </section>

      {/* 3 · Statement */}
      <section className="h-statement" id="after-demo" aria-label="What Raabta does">
        <p className="wrap h-big">
          {words('One WhatsApp number')} <Pill tone="lime" to={p('/product#inbox')} label="See the shared inbox" ><ChatMini /></Pill> {words('for your whole team,')}{' '}
          <Pill tone="night" to={p('/product#team')} label="See team logins and roles" ><TeamMini /></Pill> {words('every booking')} <Pill tone="tint" to={p('/product#bookings')} label="See bookings and reminders" ><BookMini /></Pill>{' '}
          {words('and every reminder.')}
        </p>
      </section>

      {/* 4 · Facts */}
      <section className="wrap h-facts" aria-labelledby="facts-title">
        <div className="h-facts-intro">
          <h2 id="facts-title" data-reveal>
            Simple start. <span className="voice">Straight numbers.</span>
          </h2>
          <Link className="text-link" to={p('/pricing')} data-reveal>
            See all plans →
          </Link>
        </div>
        <dl className="h-stats">
          {stats.map((x, i) => (
            <div key={x.label} data-reveal data-delay={i ? String(i * 0.06) : undefined}>
              <dt>
                {x.before}
                <span data-count={x.n}>{r.num(x.n)}</span>
                {x.after}
              </dt>
              <dd>{x.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 5 · Feature list with live preview */}
      <section className="h-features" aria-labelledby="feat-title">
        <div className="wrap">
          <h2 id="feat-title" className="h-feat-title" data-reveal>
            What’s <span className="voice">inside.</span>
          </h2>
          <div className="h-feat-grid">
            <div className="h-feat-vis" aria-hidden>
              {FEATURES.map((f, i) => (
                <div key={f.title} className={i === active ? 'on' : ''}>
                  {f.mock}
                </div>
              ))}
            </div>
            <ol className="h-feat-list">
              {FEATURES.map((f, i) => (
                <li key={f.title} className={i === active ? 'on' : ''}>
                  <Link to={p(f.to)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                    <span className="n">0{i + 1}</span>
                    <span className="t">
                      {f.title}
                      {'isNew' in f && f.isNew && <span className="h-new">New</span>}
                    </span>
                    <span className="d">
                      {f.text}
                      <small>{f.plan}</small>
                    </span>
                    <i aria-hidden>→</i>
                  </Link>
                  <div className="h-feat-inline" aria-hidden>
                    {f.mock}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 6 · Built for your business */}
      <section className="wrap h-uses" aria-labelledby="uses-title">
        <h2 id="uses-title" data-reveal>
          Built for <span className="voice">how you sell.</span>
        </h2>
        <ul className="h-uses-list">
          {USES[r.id].map((u, i) => (
            <li key={u.id} data-reveal data-delay={String(i * 0.05)}>
              <Link to={p(`/solutions#${u.id}`)}>
                <b>{u.k}</b>
                <span>{u.line}</span>
                <span className="arrow" aria-hidden>
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 6b · Australia: the rules people ask about */}
      {r.id === 'au' && (
        <section className="wrap h-rules" aria-labelledby="rules-title">
          <h2 id="rules-title" data-reveal>
            Built to help you <span className="voice">manage consent.</span>
          </h2>
          <div className="notes">
            {AU_RULES.map((x, i) => (
              <div key={x.t} className="note" data-reveal data-delay={String(i * 0.06)}>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7 · Questions */}
      <section className="wrap h-faq" aria-labelledby="hfaq-title">
        <h2 id="hfaq-title" data-reveal>
          Before you <span className="voice">start.</span>
        </h2>
        <div className="faq" data-reveal>
          {faqFor(r).slice(0, 3).map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <Link className="text-link" to={p('/pricing#faq')}>
            More questions →
          </Link>
        </div>
      </section>

      {/* 8 · Call to action */}
      <section className="h-brief" aria-labelledby="brief-title">
        <div className="wrap">
          <h2 id="brief-title" data-reveal>
            Try it on your <span className="voice">own number.</span>
          </h2>
          <div className="h-brief-actions" data-reveal data-delay="0.1">
            <PrimaryCta where="home-end" />
            <SecondaryCta where="home-end" />
          </div>
          <DemoChat />
          <p className="h-brief-note">
            {r.pilot ? r.cta.note : `${r.cta.note} · plans from ${r.money(starter.monthly)} a month`}
          </p>
        </div>
      </section>
    </div>
  )
}

/** One illustrative conversation: enquiry → teammate → booking → reminder. Plays once on load. */
function HeroChat() {
  const { people: P } = useRegion()
  return (
    <figure className="hc" aria-label={`Illustrative conversation: a customer asks for Saturday, ${P.staff} replies and the booking is confirmed with a reminder`}>
      <div className="hc-card" aria-hidden>
        <header className="hc-head">
          <span className="avatar">{P.customer[0]}</span>
          <div>
            <b>{P.customer}</b>
            <small>WhatsApp · new enquiry</small>
          </div>
          <span className="hc-tag">Illustrative</span>
        </header>
        <div className="hc-body">
          <p className="hc-b them" style={{ '--d': 0.3 } as React.CSSProperties}>
            Hi! Is Saturday free for a haircut?
          </p>
          <p className="hc-sys" style={{ '--d': 1.1 } as React.CSSProperties}>
            <span className="avatar sm">{P.staff[0]}</span> Assigned to {P.staff}
          </p>
          <p className="hc-b me" style={{ '--d': 1.9 } as React.CSSProperties}>
            Yes! Saturday has 11:00 and 4:30 open. Which suits you?
          </p>
          <p className="hc-b them" style={{ '--d': 2.8 } as React.CSSProperties}>
            11:00 please 🙂
          </p>
          <div className="hc-done" style={{ '--d': 3.6 } as React.CSSProperties}>
            <span className="hc-ok">
              <IconCheck />
            </span>
            <div>
              <b>Booked · Sat 11:00 with {P.staff}</b>
              <small>Reminder goes out the day before</small>
            </div>
          </div>
        </div>
      </div>
    </figure>
  )
}

function Pill({ tone, to, label, children }: { tone: string; to: string; label: string; children: ReactNode }) {
  return (
    <Link className={`h-pill h-pill-live t-${tone}`} to={to} aria-label={label} title={label}>
      <span className="pm" aria-hidden>
        {children}
      </span>
    </Link>
  )
}

/* Tiny looping scenes in the pills, drawn in the same style as the demo. */
function ChatMini() {
  return (
    <span className="pm-chat">
      <span className="pm-b pm-in">Is Sat free?</span>
      <span className="pm-b pm-out">Yes, 11:00 ✓✓</span>
    </span>
  )
}

function TeamMini() {
  const { people: P } = useRegion()
  return (
    <span className="pm-team">
      {[P.customer, P.c2, P.staff].map((n) => n[0]).map((l, i) => (
        <span key={l} className={`pm-av pm-av${i}`}>
          {l}
        </span>
      ))}
      <span className="pm-dot" />
    </span>
  )
}

function BookMini() {
  return (
    <span className="pm-book">
      <span className="pm-cal">
        <span className="pm-day">Sat</span>
        <span className="pm-num">11:00</span>
      </span>
      <span className="pm-tick">✓</span>
    </span>
  )
}

/** Wrap each word so the statement can light up word by word. */
function words(text: string) {
  return text.split(' ').map((w, i, a) => (
    <span key={i} className="w">
      {w}
      {i < a.length - 1 ? ' ' : ''}
    </span>
  ))
}
