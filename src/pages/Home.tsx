import { useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { DemoChat } from '../components/Chrome'
import { Link } from 'react-router-dom'
import Connect from '../components/Connect'
import Demo, { BEATS, IconBell, IconCal, IconChat, IconCheck, IconTeam } from '../components/Demo'
import { AiMock, BookingMock, CampaignMock, EcosystemMock, FormsMock, InboxMock } from '../components/Mocks'
import { gsap, ScrollTrigger, useGsap, useReveals } from '../lib/motion'
import { LINKS, PLANS, TRIAL, inr } from '../lib/site'
import '../home.css'

/* --------------------------------------------------------------------------
   Home. Section order: hero wordmark + card fan → split words that open into
   the click-through demo → statement → facts → two feature cards → customer
   timeline → feature list with live preview → connected apps film →
   call to action.
   Every product screen is illustrative.
   -------------------------------------------------------------------------- */

const FEATURES = [
  {
    title: 'AI assistant',
    text: 'Answers enquiries instantly in Hindi, Hinglish, Punjabi or English, captures the lead, and hands over to your team when needed.',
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
    text: 'A neat form inside the chat, with no website or links. Answers are saved, turned into an enquiry and sent to your team.',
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

const OUTCOMES = [
  'Answer enquiries as a team',
  'Turn chats into bookings',
  'Run opt-in campaigns with the cost shown first',
]

const FLOW = [
  { stage: 'Opt-in', bar: 'Join page, QR code & JOIN', to: '/product#join' },
  { stage: 'First chat', bar: 'AI replies in their language', to: '/product#ai' },
  { stage: 'Enquiry tracked', bar: 'Every lead on a board, with follow-ups', to: '/product#enquiries' },
  { stage: 'Booking', bar: 'Book inside WhatsApp', to: '/product#bookings' },
  { stage: 'Reminder', bar: 'Automatic reminders', to: '/product#bookings' },
  { stage: 'Follow-up', bar: 'Smart follow-ups & campaigns', to: '/product#reminders' },
]

const starter = PLANS[0]

// Pinned demo timeline: window opens over REVEAL, then the demo plays over PLAY
const REVEAL = 1.35
const PLAY = 2.6

export default function Home() {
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

        // Hero: cards deal out of a stack, wordmark rises
        gsap.fromTo('.h-fc-body', { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.08, delay: 0.15, clearProps: 'transform,opacity' })
        gsap.fromTo('.h-word', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.3, ease: 'expo.out', clearProps: 'transform,opacity' })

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
              el.textContent = Math.round(obj.v).toLocaleString('en-IN')
            },
          })
        })

        // Timeline bars draw in
        gsap.from('.h-bar', {
          scaleX: 0,
          transformOrigin: '0% 50%',
          duration: 0.8,
          ease: 'expo.out',
          stagger: 0.12,
          scrollTrigger: { trigger: '.h-flow-grid', start: 'top 75%', once: true },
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
              <span className="dot" /> Official WhatsApp Business API · Made for how India sells
            </span>
            <h1 id="hero-title">
              Run campaigns, share an inbox and take bookings <span className="voice">on WhatsApp.</span>
            </h1>
            <ul className="h-outcomes">
              {OUTCOMES.map((o) => (
                <li key={o}>
                  <IconCheck /> {o}
                </li>
              ))}
            </ul>
            <div className="hero-ctas">
              <a className="btn btn-lime" href={LINKS.trial}>
                Start free trial <span className="arrow">→</span>
              </a>
              <a className="btn btn-ghost" href="#try" onClick={openDemo}>
                Try the demo ↓
              </a>
            </div>
            <p className="h-hero-trial">
              {TRIAL.line}
            </p>
          </div>
        </div>

        <div className="h-fan" aria-hidden>
          <FanCard i={0} tone="paper" label="WhatsApp">
            <div className="h-mini-b them">Hi! Is Saturday free?</div>
            <div className="h-mini-b me">Yes, 11:00 works?</div>
          </FanCard>
          <FanCard i={1} tone="night" label="Inbox · 3 waiting">
            {['Ananya', 'Rohit', 'Kavya'].map((n, k) => (
              <div key={n} className={`h-mini-row${k === 0 ? ' on' : ''}`}>
                <span className="avatar">{n[0]}</span>
                {n}
              </div>
            ))}
          </FanCard>
          <FanCard i={2} tone="lime" label="Booking">
            <div className="h-mini-ok">
              <IconCheck />
            </div>
            <b className="h-mini-big">Sat 11:00</b>
            <small>with Meera · confirmed</small>
          </FanCard>
          <FanCard i={3} tone="tint" label="Campaign">
            <b className="h-mini-big">412</b>
            <small>opted-in contacts</small>
            <span className="chip">Cost shown before sending</span>
          </FanCard>
        </div>

        <div className="h-word" aria-hidden>
          Raabta
        </div>
        <p className="h-illus">Product screens are illustrative</p>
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
      <section className="h-statement" aria-label="What Raabta does">
        <p className="wrap h-big">
          {words('One WhatsApp number')} <Pill tone="lime" to="/product#inbox" label="See the shared inbox" ><ChatMini /></Pill> {words('for your whole team,')}{' '}
          <Pill tone="night" to="/product#team" label="See team logins and roles" ><TeamMini /></Pill> {words('every booking')} <Pill tone="tint" to="/product#bookings" label="See bookings and reminders" ><BookMini /></Pill>{' '}
          {words('and every reminder.')}
        </p>
      </section>

      {/* 4 · Facts */}
      <section className="wrap h-facts" aria-labelledby="facts-title">
        <div className="h-facts-intro">
          <h2 id="facts-title" data-reveal>
            Simple start. <span className="voice">Straight numbers.</span>
          </h2>
          <Link className="text-link" to="/pricing" data-reveal>
            See all plans →
          </Link>
        </div>
        <dl className="h-stats">
          <div data-reveal>
            <dt>
              <span data-count="14">14</span>
            </dt>
            <dd>days of Growth, free to try</dd>
          </div>
          <div data-reveal data-delay="0.06">
            <dt>
              <span data-count="50">50</span>
            </dt>
            <dd>AI replies included in the trial</dd>
          </div>
          <div data-reveal data-delay="0.12">
            <dt>
              ₹<span data-count={starter.monthly}>{starter.monthly.toLocaleString('en-IN')}</span>
            </dt>
            <dd>a month for {starter.name}, before GST</dd>
          </div>
          <div data-reveal data-delay="0.18">
            <dt>
              +<span data-count="15">15</span>%
            </dt>
            <dd>on top of WhatsApp’s own message cost</dd>
          </div>
        </dl>
      </section>

      {/* 5 · Two big cards */}
      <section className="wrap h-work" aria-labelledby="work-title">
        <div className="h-head">
          <h2 id="work-title" data-reveal>
            See it <span className="voice">at work.</span>
          </h2>
          <Link className="text-link" to="/product" data-reveal>
            All features →
          </Link>
        </div>
        <div className="h-work-grid">
          <Link className="h-card" to="/product#inbox" data-reveal>
            <div className="h-card-vis">
              <InboxMock />
            </div>
            <div className="h-card-meta">
              <h3>Shared inbox</h3>
              <span>One number, the whole team</span>
              <i aria-hidden>→</i>
            </div>
          </Link>
          <Link className="h-card" to="/product#bookings" data-reveal data-delay="0.08">
            <div className="h-card-vis tint">
              <BookingMock />
            </div>
            <div className="h-card-meta">
              <h3>Bookings</h3>
              <span>Booked inside the chat</span>
              <i aria-hidden>→</i>
            </div>
          </Link>
        </div>
      </section>

      {/* 6 · Customer timeline */}
      <section className="wrap h-flow" aria-labelledby="flow-title">
        <div className="h-head">
          <h2 id="flow-title" data-reveal>
            How a customer <span className="voice">moves.</span>
          </h2>
          <p data-reveal>Tap a step to see how it works.</p>
        </div>
        <ol className="h-flow-grid">
          {FLOW.map((f, i) => (
            <li key={f.stage} style={{ '--i': i } as React.CSSProperties}>
              <span className="h-stage">
                <b>0{i + 1}</b> {f.stage}
              </span>
              <Link className="h-bar" to={f.to}>
                {f.bar} <i aria-hidden>→</i>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* 7 · Feature list with live preview */}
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
                  <Link to={f.to} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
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

      {/* 8 · Works with LoyaltyFold and TheQRLinks */}
      <Connect />

      {/* 9 · Call to action */}
      <section className="h-brief" aria-labelledby="brief-title">
        <div className="wrap">
          <h2 id="brief-title" data-reveal>
            Got a question? <span className="voice">Say hello.</span>
          </h2>
          <div className="h-brief-actions" data-reveal data-delay="0.1">
            <a className="btn btn-lime" href={LINKS.trial}>
              Start free trial <span className="arrow">→</span>
            </a>
            <a className="btn btn-ghost" href={LINKS.demo}>
              Book a demo
            </a>
          </div>
          <DemoChat />
          <p className="h-brief-note">
            14 days of Growth free · No card needed · plans from {inr(starter.monthly)} a month
          </p>
        </div>
      </section>
    </div>
  )
}

function FanCard({ i, tone, label, children }: { i: number; tone: string; label: string; children: ReactNode }) {
  return (
    <div className="h-fc" style={{ '--i': i } as React.CSSProperties}>
      <div className={`h-fc-body t-${tone}`}>
        <span className="h-fc-label">{label}</span>
        <div className="h-fc-content">{children}</div>
      </div>
    </div>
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
  return (
    <span className="pm-team">
      {['A', 'R', 'M'].map((l, i) => (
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
