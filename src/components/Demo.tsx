import { useEffect, useRef, useState, type ReactNode } from 'react'
import { LINKS } from '../lib/site'
import '../demo.css'
import { Ini, Nm, RLink } from '../lib/region'

/* --------------------------------------------------------------------------
   Homepage hero: a click-through demo. The visitor plays the customer and the
   team, one tap per step. Everything shown is illustrative.
   -------------------------------------------------------------------------- */

type Step = 0 | 1 | 2 | 3 | 4

const STEPS: { label: string; hint: string; scrollHint: string; icon: ReactNode }[] = [
  { label: 'Message', hint: 'Tap send to message the business', scrollHint: 'Tap send to start, or keep scrolling', icon: <IconChat /> },
  { label: 'Inbox', hint: 'Tap assign to hand it to a teammate', scrollHint: 'The team picks it up in the inbox', icon: <IconTeam /> },
  { label: 'Book', hint: 'Pick any time — it’s your choice', scrollHint: 'The customer picks a time', icon: <IconCal /> },
  { label: 'Remind', hint: 'Skip ahead to the day before', scrollHint: 'A reminder the day before', icon: <IconBell /> },
]

/** Scroll-driven script: each beat is a snapshot of the demo. */
export const BEATS = 10

const SLOTS = ['Sat 10:30', 'Sat 11:00', 'Sat 12:30', 'Sun 10:00']
const HELLO = 'Hi! Is Saturday free?'

export default function Demo({
  embed = false,
  beat,
  onBeat,
}: {
  embed?: boolean
  beat?: number
  /** When the page drives the demo by scroll, taps ask the page to scroll to a beat. */
  onBeat?: (b: number) => void
}) {
  const [step, setStep] = useState<Step>(0)
  const [sent, setSent] = useState(false)
  const [assigned, setAssigned] = useState(false)
  const [slot, setSlot] = useState<string | null>(null)
  const [reminded, setReminded] = useState(false)
  const [answer, setAnswer] = useState<string | null>(null)
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  /** Jump to a step with everything before it already done. */
  const goTo = (s: Step) => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setSent(s > 0)
    setAssigned(s > 1)
    setSlot(s > 2 ? 'Sat 11:00' : null)
    setReminded(s > 3)
    setAnswer(s > 3 ? 'See you there' : null)
    setStep(s)
  }

  // When the page drives the demo by scroll, show the snapshot for this beat.
  useEffect(() => {
    if (beat === undefined) return
    timers.current.forEach(clearTimeout)
    timers.current = []
    const b = beat
    setSent(b >= 1)
    setAssigned(b >= 3)
    setSlot((prev) => (b >= 5 ? (prev ?? 'Sat 11:00') : null))
    setReminded(b >= 7)
    setAnswer(b >= 8 ? 'See you there' : null)
    setStep((b >= 9 ? 4 : b >= 6 ? 3 : b >= 4 ? 2 : b >= 2 ? 1 : 0) as Step)
  }, [beat])

  const STEP_BEAT = [0, 2, 4, 6, 9]
  const send = () => {
    if (onBeat) return onBeat(2)
    setSent(true)
    later(() => setStep(1), 900)
  }
  const assign = () => {
    if (onBeat) return onBeat(4)
    setAssigned(true)
    later(() => setStep(2), 1600)
  }
  const pick = (s: string) => {
    if (slot) return
    if (onBeat) {
      setSlot(s)
      return onBeat(6)
    }
    setSlot(s)
    later(() => setStep(3), 2000)
  }
  const remind = () => (onBeat ? onBeat(7) : setReminded(true))
  const reply = (a: string) => {
    if (answer) return
    if (onBeat) return onBeat(9)
    setAnswer(a)
    later(() => setStep(4), 1200)
  }

  const view = step === 1 ? 'inbox' : 'phone'

  return (
    <section className={embed ? 'demo demo--embed' : 'demo'} aria-labelledby="demo-title">
      <div className="wrap demo-grid">
        <div className="demo-copy">
          <span className="eyebrow">
            <span className="dot" /> WhatsApp for your business
          </span>
          {embed ? (
            <>
              <h2 id="demo-title" tabIndex={-1}>
                {beat !== undefined ? (
                  <>
                    One customer, <span className="voice">start to finish.</span>
                  </>
                ) : (
                  <>
                    Try it. <span className="voice">Four taps.</span>
                  </>
                )}
              </h2>
              <p className="lede">
                {beat !== undefined
                  ? 'One customer, from first hello to reminder. Scroll, or tap to move ahead.'
                  : 'Play the customer and the team, from first hello to reminder.'}
              </p>
            </>
          ) : (
            <>
              <h1 id="demo-title">
                Turn everyday conversations into <span className="voice">lasting customer relationships.</span>
              </h1>
              <p className="lede">Chats, campaigns and bookings on one official WhatsApp number. Try it →</p>
            </>
          )}

          <ol className="demo-steps" aria-label="Demo steps">
            {STEPS.map((s, i) => (
              <li key={s.label}>
                <button
                  type="button"
                  className={i < step ? 'done' : ''}
                  aria-current={i === step ? 'step' : undefined}
                  onClick={() => (onBeat ? onBeat(STEP_BEAT[i]) : goTo(i as Step))}
                >
                  <span className="ic" aria-hidden>
                    {i < step ? <IconCheck /> : s.icon}
                  </span>
                  <span className="lbl">{s.label}</span>
                </button>
              </li>
            ))}
          </ol>

          {!embed && (
            <>
              <div className="hero-ctas">
                <a className="btn btn-lime" href={LINKS.trial}>
                  Start free trial <span className="arrow">→</span>
                </a>
                <RLink className="btn btn-ghost" to="/product">
                  Explore the product
                </RLink>
              </div>
              <p className="hero-note">14 days of Growth free · No card needed</p>
            </>
          )}
        </div>

        <div className="demo-stage">
          <div className="demo-hint-row">
          <p className="demo-hint" aria-live="polite">
            {step < 4 ? (
              <>
                <b>{step + 1}/4</b> {beat !== undefined ? STEPS[step].scrollHint : STEPS[step].hint}
              </>
            ) : (
              <>
                <b>Done</b> One hello, start to finish
              </>
            )}
          </p>
          {embed && step < 4 && (
            <a className="demo-skip" href="#after-demo">
              Skip demo ↓
            </a>
          )}
          </div>

          <div className={`device v-${view}`}>
            <div className="device-tag">{view === 'inbox' ? 'Your team’s Raabta inbox' : 'Your customer’s WhatsApp'}</div>

            {view === 'phone' ? (
              <div className="dm-phone">
                <header className="wa-head">
                  <span className="avatar">Y</span>
                  <div>
                    <b>Your business</b>
                    <small>Official WhatsApp account</small>
                  </div>
                </header>

                <div className="wa-chat">
                  {sent && <Bubble me>{HELLO}</Bubble>}
                  {step >= 2 && assigned && <Bubble>Yes! Let’s find a time for you.</Bubble>}

                  {step >= 2 && (
                    <>
                      <Bubble>Here are the open times with <Nm k="staff" />. Tap one 👇</Bubble>
                      <div className="wa-slots">
                        {SLOTS.map((s) => (
                          <button
                            key={s}
                            type="button"
                            className={slot === s ? 'on' : ''}
                            disabled={!!slot && slot !== s}
                            data-pulse={!slot && step === 2 ? '' : undefined}
                            onClick={() => pick(s)}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                  {slot && <Bubble me>{slot}</Bubble>}
                  {slot && (
                    <div className="wa-confirm pop">
                      <IconCheck />
                      <div>
                        <b>Booked</b>
                        <small>{slot} · with <Nm k="staff" /> · confirmation sent automatically</small>
                      </div>
                    </div>
                  )}

                  {step >= 3 && (
                    <>
                      <div className="wa-day">The day before</div>
                      {!reminded ? (
                        <button type="button" className="demo-action" data-pulse="" onClick={remind}>
                          <IconFast /> Skip to the day before
                        </button>
                      ) : (
                        <>
                          <Bubble>Reminder: see you tomorrow, {slot} with <Nm k="staff" />.</Bubble>
                          <div className="wa-qr">
                            {['See you there', 'Reschedule'].map((a) => (
                              <button
                                key={a}
                                type="button"
                                className={answer === a ? 'on' : ''}
                                disabled={!!answer && answer !== a}
                                data-pulse={!answer ? '' : undefined}
                                onClick={() => reply(a)}
                              >
                                {a}
                              </button>
                            ))}
                          </div>
                          {answer && <Bubble me>{answer}</Bubble>}
                        </>
                      )}
                    </>
                  )}
                  <AutoScroll dep={`${step}${sent}${slot}${reminded}${answer}`} />
                </div>

                <div className="wa-compose">
                  <span className={sent ? 'ph' : ''}>{sent ? 'Message' : HELLO}</span>
                  <button
                    type="button"
                    aria-label="Send message"
                    disabled={sent}
                    data-pulse={!sent ? '' : undefined}
                    onClick={send}
                  >
                    <IconSend />
                  </button>
                </div>

                {step === 4 && (
                  <div className="demo-done pop">
                    <h2>
                      That’s <span className="voice">Raabta.</span>
                    </h2>
                    <p>Message, team, booking and reminder: one number, one place.</p>
                    <a className="btn btn-lime" href={LINKS.trial}>
                      Start free trial <span className="arrow">→</span>
                    </a>
                    <button type="button" className="btn btn-ghost" onClick={() => (onBeat ? onBeat(0) : goTo(0))}>
                      ↺ Play again
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="dm-inbox">
                <header className="ib-head">
                  <b>Inbox</b>
                  <span className="chip">{assigned ? '2 waiting' : '3 waiting'}</span>
                </header>
                <ul className="ib-list">
                  <li className="on">
                    <span className="avatar"><Ini k="customer" /></span>
                    <div>
                      <b><Nm k="customer" /></b>
                      <small>{HELLO}</small>
                    </div>
                    {!assigned && <span className="new">New</span>}
                  </li>
                  <li>
                    <span className="avatar"><Ini k="c2" /></span>
                    <div>
                      <b><Nm k="c2" /></b>
                      <small>Is the blue one back in stock?</small>
                    </div>
                  </li>
                  <li>
                    <span className="avatar"><Ini k="c3" /></span>
                    <div>
                      <b><Nm k="c3" /></b>
                      <small>Thank you!</small>
                    </div>
                  </li>
                </ul>
                <div className="ib-thread">
                  <Bubble>{HELLO}</Bubble>
                  {!assigned ? (
                    <button type="button" className="demo-action" data-pulse="" onClick={assign}>
                      <span className="avatar sm"><Ini k="staff" /></span> Assign to <Nm k="staff" />
                    </button>
                  ) : (
                    <>
                      <div className="ib-sys pop">Assigned to <Nm k="staff" /></div>
                      <Bubble me delay>
                        Yes! Let’s find a time for you.
                      </Bubble>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
          <p className="demo-illus">Illustrative demo · not a real customer</p>
        </div>
      </div>
    </section>
  )
}

function Bubble({ me, delay, children }: { me?: boolean; delay?: boolean; children: ReactNode }) {
  return <div className={`wa-b ${me ? 'me' : 'them'} pop${delay ? ' late' : ''}`}>{children}</div>
}

/** Keep the newest message in view inside the chat (not the page). */
function AutoScroll({ dep }: { dep: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const box = ref.current?.parentElement
    if (box) box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' })
  }, [dep])
  return <span ref={ref} aria-hidden />
}

/* ---- icons ---- */
const svg = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
export function IconChat() {
  return (
    <svg {...svg}>
      <path d="M4 5h16v11H9l-5 4z" />
    </svg>
  )
}
export function IconTeam() {
  return (
    <svg {...svg}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 19c0-3 3-5 6-5s6 2 6 5" />
      <circle cx="17" cy="9" r="2.4" />
      <path d="M16 14c3 0 5 2 5 4.5" />
    </svg>
  )
}
export function IconCal() {
  return (
    <svg {...svg}>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </svg>
  )
}
export function IconBell() {
  return (
    <svg {...svg}>
      <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </svg>
  )
}
export function IconCheck() {
  return (
    <svg {...svg}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}
export function IconSend() {
  return (
    <svg {...svg} fill="currentColor" stroke="none">
      <path d="M3 20.5l18-8.5L3 3.5v6.6l12 1.9-12 1.9z" />
    </svg>
  )
}
function IconFast() {
  return (
    <svg {...svg} width={18} height={18}>
      <path d="M4 6l7 6-7 6zM13 6l7 6-7 6z" />
    </svg>
  )
}
