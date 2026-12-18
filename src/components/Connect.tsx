import { useEffect, useRef, useState, type ReactNode } from 'react'
import { prefersReducedMotion } from '../lib/motion'
import { LINKS } from '../lib/site'
import { IconBell, IconCal, IconChat, IconCheck, IconTeam } from './Demo'
import '../connect.css'
import { Nm, localise, useRegion } from '../lib/region'

/* --------------------------------------------------------------------------
   "Works with LoyaltyFold and TheQRLinks": a short looping film of how
   TARAHUT's other two apps feed Raabta. Facts come from the two integration
   guides (1 Dec 2026). Only live features; the "coming next" list stays off.
   Names and messages are illustrative.
   -------------------------------------------------------------------------- */

type At = 'src' | 'hub' | 'phone'
type Step = { label: string; text: string; at: At }
type AppId = 'loyalty' | 'qr'

const APPS: Record<AppId, { name: string; tag: string; price: string; steps: Step[] }> = {
  loyalty: {
    name: 'LoyaltyFold',
    tag: 'Every loyalty customer becomes a WhatsApp contact',
    price: 'LoyaltyFold from ₹1,599 a month + GST',
    steps: [
      { label: 'Join', at: 'src', text: 'A customer joins your loyalty card: by scanning your counter QR, online, or added by you.' },
      { label: 'Opt in', at: 'src', text: 'They tick the box to get messages from you on WhatsApp.' },
      { label: 'Sync', at: 'hub', text: 'Within a minute they are a contact in Raabta, tagged loyaltyfold, with their tier and where they joined.' },
      { label: 'Reach', at: 'phone', text: 'Send a festival offer or a double-points weekend to everyone who opted in, in one campaign.' },
      { label: 'Chat', at: 'hub', text: 'Replies land in your Raabta inbox, and your team already knows who they are.' },
    ],
  },
  qr: {
    name: 'TheQRLinks',
    tag: 'Every enquiry with a phone number gets an instant WhatsApp reply',
    price: `TheQRLinks Pro ₹249 a month`,
    steps: [
      { label: 'Scan', at: 'src', text: 'A customer scans your QR or wallet card, or taps your link.' },
      { label: 'Enquire', at: 'src', text: 'They send your enquiry form and tick “Reply to me on WhatsApp”.' },
      { label: 'Reply', at: 'phone', text: 'Your reply reaches them on WhatsApp within seconds, from your business number.' },
      { label: 'Alert', at: 'hub', text: 'Your team gets a WhatsApp alert with their name, city and message.' },
      { label: 'Book', at: 'phone', text: 'They book through your Raabta booking page, with a confirmation and a reminder.' },
      { label: 'Follow up', at: 'phone', text: 'Follow up, or ask for a Google review, in one tap.' },
      { label: 'Measure', at: 'hub', text: 'See which QR, card or staff member brings real conversations, from scan to sale.' },
    ],
  },
}
const ORDER: AppId[] = ['loyalty', 'qr']
const STEP_MS = 3400

export default function Connect() {
  const [app, setApp] = useState<AppId>('loyalty')
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const [inView, setInView] = useState(false)
  const root = useRef<HTMLElement>(null)

  const flow = APPS[app]
  const cur = flow.steps[step]
  const r = useRegion()

  // Only run the film while it is on screen
  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || !inView) return
    const t = window.setTimeout(() => {
      if (step < flow.steps.length - 1) setStep(step + 1)
      else {
        setApp(ORDER[(ORDER.indexOf(app) + 1) % ORDER.length])
        setStep(0)
      }
    }, step === flow.steps.length - 1 ? STEP_MS + 1200 : STEP_MS)
    return () => window.clearTimeout(t)
  }, [playing, inView, step, app, flow.steps.length])

  const pick = (a: AppId) => {
    setApp(a)
    setStep(0)
  }
  const go = (i: number) => {
    setStep(i)
    setPlaying(false)
  }

  const on = (n: number) => (step >= n ? 'on' : '')
  const running = playing && inView

  return (
    <section ref={root} className="cx" aria-labelledby="cx-title" data-app={app} data-at={cur.at}>
      <div className="wrap">
        <div className="cx-head">
          <span className="eyebrow" data-reveal>
            <span className="dot" /> Works with TARAHUT’s other apps
          </span>
          <h2 id="cx-title" data-reveal data-delay="0.05">
            Your loyalty card and your QR codes, <span className="voice">talking on WhatsApp.</span>
          </h2>
          <p className="lede" data-reveal data-delay="0.1">
            LoyaltyFold and TheQRLinks connect with one Raabta key. Every customer they bring in lands in
            your WhatsApp inbox, ready for a reply, a booking or a campaign.
          </p>
        </div>

        <div className="cx-tabs" role="group" aria-label="Choose an app">
          {ORDER.map((id) => (
            <button key={id} type="button" aria-pressed={app === id} onClick={() => pick(id)}>
              <b>{APPS[id].name} + Raabta</b>
              <small>{APPS[id].tag}</small>
            </button>
          ))}
        </div>

        <div className="cx-film">
          {/* Where we are, on phones */}
          <ol className="cx-nodes" aria-hidden>
            <li className={cur.at === 'src' ? 'on' : ''}>{flow.name}</li>
            <li className={cur.at === 'hub' ? 'on' : ''}>Raabta</li>
            <li className={cur.at === 'phone' ? 'on' : ''}>Customer’s WhatsApp</li>
          </ol>

          <div className="cx-stage" aria-hidden key={app}>
            <div className={`cx-panel cx-src ${cur.at === 'src' ? 'focus' : ''}`}>
              <span className="cx-cap">{flow.name}</span>
              {app === 'loyalty' ? <LoyaltySource on={on} /> : <QrSource on={on} />}
            </div>

            <Wire key={`a${step}`} active={cur.at !== 'src'} />

            <div className={`cx-panel cx-hub ${cur.at === 'hub' ? 'focus' : ''}`}>
              <span className="cx-cap">Raabta</span>
              {app === 'loyalty' ? <LoyaltyHub on={on} /> : <QrHub on={on} step={step} />}
            </div>

            <Wire key={`b${step}`} active={cur.at === 'phone'} />

            <div className={`cx-panel cx-phone ${cur.at === 'phone' ? 'focus' : ''}`}>
              <span className="cx-cap">Customer’s WhatsApp</span>
              <div className="cx-wa">
                <div className="cx-wa-head">
                  <span className="av">YS</span>
                  <div>
                    Your shop <small>Business account</small>
                  </div>
                </div>
                <div className="cx-wa-chat">
                  {app === 'loyalty' ? <LoyaltyPhone on={on} /> : <QrPhone on={on} />}
                </div>
              </div>
            </div>
          </div>

          <div className="cx-bar">
            <button
              type="button"
              className="cx-play"
              onClick={() => setPlaying(!playing)}
              aria-label={playing ? 'Pause the animation' : 'Play the animation'}
            >
              {playing ? (
                <svg viewBox="0 0 24 24" aria-hidden>
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M7 5l12 7-12 7z" />
                </svg>
              )}
            </button>
            <ol className="cx-steps" aria-label={`${flow.name} steps`}>
              {flow.steps.map((s, i) => (
                <li key={s.label}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-current={i === step ? 'step' : undefined}
                    className={i < step ? 'done' : i === step ? 'now' : ''}
                  >
                    <span className="cx-seg">
                      <i
                        key={`${app}${step}${running}`}
                        style={{ animationDuration: `${STEP_MS}ms`, animationPlayState: running ? 'running' : 'paused' }}
                      />
                    </span>
                    {s.label}
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <p className="cx-caption" aria-live={playing ? 'off' : 'polite'}>
            <b>
              {String(step + 1).padStart(2, '0')} · {cur.label}
            </b>
            {localise(cur.text, r)}
          </p>
        </div>

        <div className="cx-foot">
          <ul className="cx-trust">
            <li>
              <IconCheck /> Opt-in only: messages go to customers who ticked the WhatsApp box
            </li>
            <li>
              <IconCheck /> STOP always wins, whatever any app says
            </li>
            <li>
              <IconCheck /> Every message comes from your own verified business number
            </li>
          </ul>
          <div className="cx-need">
            <p>
              <b>What you need:</b> Raabta Pro{r.pilot ? '' : ` (${r.money(r.prices.pro.monthly)} a month ${r.taxTag})`} and{' '}
              {r.id === 'au' ? `${flow.name} (ask us for Australian pricing)` : flow.price}. Set up by pasting one
              Raabta key into the app.
            </p>
            <a className="btn btn-ghost" href={LINKS.contact}>
              Ask us about connecting <span className="arrow">→</span>
            </a>
          </div>
          <p className="cx-illus">Illustrative animation · names and messages are examples</p>
        </div>
      </div>
    </section>
  )
}

function Wire({ active }: { active: boolean }) {
  return (
    <div className={`cx-wire ${active ? 'go' : ''}`}>
      <span />
    </div>
  )
}

type On = (n: number) => string

/* ---------------- LoyaltyFold ---------------- */
function LoyaltySource({ on }: { on: On }) {
  return (
    <>
      <div className={`cx-card cx-in ${on(0)}`}>
        <div className="cx-card-top">
          <b>Your shop</b>
          <span>Gold</span>
        </div>
        <div className="cx-stamps">
          {Array.from({ length: 8 }, (_, i) => (
            <i key={i} className={i < 5 ? 'full' : ''} />
          ))}
        </div>
        <small>Loyalty card · in their phone’s wallet</small>
      </div>
      <div className={`cx-form cx-in ${on(0)}`}>
        <small>Add a customer</small>
        <div className="cx-field"><Nm k="lead" /></div>
        <label className={`cx-tick ${on(1)}`}>
          <span className="box">
            <IconCheck />
          </span>
          They’re happy to get messages from us on WhatsApp
        </label>
      </div>
    </>
  )
}

function LoyaltyHub({ on }: { on: On }) {
  return (
    <>
      <div className={`cx-contact cx-in ${on(2)}`}>
        <span className="av">A</span>
        <div>
          <b><Nm k="lead" /></b>
          <div className="cx-tags">
            <span className="chip lime">loyaltyfold</span>
            <span className="chip mint">Gold tier</span>
          </div>
          <small>Joined at the counter · opted in</small>
        </div>
      </div>
      <div className={`cx-row cx-in ${on(3)}`}>
        <span className="ic">
          <IconTeam />
        </span>
        <div>
          <small>Campaign · segment: loyaltyfold</small>
          Double-points weekend
        </div>
      </div>
      <div className={`cx-row cx-in ${on(4)}`}>
        <span className="ic">
          <IconChat />
        </span>
        <div>
          <small>Inbox · <Nm k="lead" /> · on your loyalty card</small>
          “I’ll come in on Saturday!”
        </div>
      </div>
      {!on(2) && <p className="cx-wait">Waiting for new customers…</p>}
    </>
  )
}

function LoyaltyPhone({ on }: { on: On }) {
  return (
    <>
      <Bubble show={on(3)}>Double points this weekend, just for our loyalty members. See you soon!</Bubble>
      <Bubble show={on(4)} me>
        I’ll come in on Saturday!
      </Bubble>
    </>
  )
}

/* ---------------- TheQRLinks ---------------- */
function QrSource({ on }: { on: On }) {
  return (
    <>
      <div className={`cx-qr cx-in on`}>
        <svg viewBox="0 0 21 21" aria-hidden>
          {QR_CELLS.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
          ))}
        </svg>
        <span className="cx-scan" />
        <small>Counter QR · ?ref=counter</small>
      </div>
      <div className={`cx-form cx-in ${on(1)}`}>
        <small>Enquiry form</small>
        <div className="cx-field"><Nm k="lead" /></div>
        <div className="cx-field">Do you deliver to my area?</div>
        <label className={`cx-tick ${on(1)}`}>
          <span className="box">
            <IconCheck />
          </span>
          Reply to me on WhatsApp
        </label>
      </div>
    </>
  )
}

function QrHub({ on, step }: { on: On; step: number }) {
  const city = useRegion().id === 'au' ? 'Parramatta' : 'Ludhiana'
  return (
    <>
      <div className={`cx-row alert cx-in ${on(3)}`}>
        <span className="ic">
          <IconBell />
        </span>
        <div>
          <small>Team alert · new enquiry</small>
          <Nm k="lead" /> via TheQRLinks form · {city} · “Do you deliver?”
        </div>
      </div>
      <div className={`cx-row cx-in ${on(4)}`}>
        <span className="ic">
          <IconCal />
        </span>
        <div>
          <small>Booking calendar</small>
          <Nm k="lead" /> · Sat 11:00
        </div>
      </div>
      <div className={`cx-stats cx-in ${on(6)}`}>
        <small>Where the chats came from</small>
        {[
          ['page-counter', 82],
          ['card-staff', 58],
          ['links page', 36],
        ].map(([k, w]) => (
          <div key={k} className="cx-stat">
            <span>{k}</span>
            <i style={{ width: step >= 6 ? `${w}%` : 0 }} />
          </div>
        ))}
      </div>
      {!on(3) && <p className="cx-wait">Waiting for new enquiries…</p>}
    </>
  )
}

function QrPhone({ on }: { on: On }) {
  return (
    <>
      <Bubble show={on(2)}>
        Hi <Nm k="lead" />, thank you for your enquiry with Your shop. We have received it and will get back to you shortly.
      </Bubble>
      <Bubble show={on(4)}>
        <span className="cx-ok">
          <IconCheck /> Booked · Sat 11:00
        </span>
        We’ll send you a reminder the day before.
      </Bubble>
      <Bubble show={on(5)}>Thanks for visiting! Would you leave us a quick Google review? ⭐</Bubble>
    </>
  )
}

function Bubble({ show, me, children }: { show: string; me?: boolean; children: ReactNode }) {
  if (!show) return null
  return <div className={`cx-b ${me ? 'me' : ''}`}>{children}</div>
}

/* A fixed, decorative QR-like pattern (not a real code). */
const QR_CELLS: [number, number][] = (() => {
  const cells: [number, number][] = []
  const finder = (ox: number, oy: number) => {
    for (let y = 0; y < 7; y++)
      for (let x = 0; x < 7; x++) {
        const edge = x === 0 || y === 0 || x === 6 || y === 6
        const core = x >= 2 && x <= 4 && y >= 2 && y <= 4
        if (edge || core) cells.push([ox + x, oy + y])
      }
  }
  finder(0, 0)
  finder(14, 0)
  finder(0, 14)
  let s = 7
  for (let y = 0; y < 21; y++)
    for (let x = 0; x < 21; x++) {
      const inFinder = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)
      if (inFinder) continue
      s = (s * 1103515245 + 12345) & 0x7fffffff
      if (s % 100 < 45) cells.push([x, y])
    }
  return cells
})()
