import { useRef, useState, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGsap, useMedia, useReducedMotion } from '../lib/motion'
import { LINKS } from '../lib/site'
import '../journey.css'
import { Ini, Nm, RLink, useRegion } from '../lib/region'

/**
 * THE JOURNEY OF A HELLO
 * One message bubble (.jy-obj) travels through the homepage and changes form:
 * hello → shared inbox → booking calendar → reminder & follow-up → a tile in the
 * workspace → the closing line. The object keeps the same paper surface, lime
 * accent and shadow in every form, so the scenes read as one continuous story.
 *
 * Everything shown is illustrative — "Ananya" and the team are invented.
 * CSS default = finished state; motion only enhances. Mobile and reduced motion
 * get the same story as stacked, static scenes.
 */

/* ---------------------------------------------------------------- forms -- */

const HELLO_TEXT = 'Hi! Do you have an appointment available?'
const REPLY_TEXT = 'Yes! Let’s find a time for you.'

function FormHello() {
  return (
    <div className="jy-form f-hello">
      <div className="jy-hello-head">
        <span className="avatar"><Ini k="customer" /></span>
        <div>
          <b><Nm k="customer" /></b>
          <small>New conversation · WhatsApp</small>
        </div>
        <span className="when">10:42</span>
      </div>
      <p>{HELLO_TEXT}</p>
    </div>
  )
}

function FormInbox() {
  return (
    <div className="jy-form f-inbox">
      <div className="jy-bar">
        <b>Inbox</b>
        <span className="chip">3 waiting</span>
      </div>
      <div className="jy-inbox">
        <ul className="jy-list">
          <li className="on">
            <span className="avatar"><Ini k="customer" /></span>
            <div>
              <b><Nm k="customer" /></b>
              <span className="chip mint jy-assigned"><Nm k="staff" /></span>
            </div>
          </li>
          <li>
            <span className="avatar s"><Ini k="c2" /></span>
            <div>
              <b><Nm k="c2" /></b>
              <small>See you next week</small>
            </div>
          </li>
          <li>
            <span className="avatar v"><Ini k="c3" /></span>
            <div>
              <b><Nm k="c3" /></b>
              <small>Instagram</small>
            </div>
          </li>
        </ul>
        <div className="jy-thread">
          <div className="jy-thread-head">
            <span className="avatar"><Ini k="customer" /></span>
            <div>
              <b><Nm k="customer" /></b>
              <small>Opted in via join page</small>
            </div>
            <span className="jy-assign">
              <span className="avatar sm v"><Ini k="staff" /></span> <Nm k="staff" />
            </span>
          </div>
          <div className="jy-thread-body">
            <div className="bubble in jy-hello-copy">
              {HELLO_TEXT}
              <span className="time">10:42</span>
            </div>
            <div className="jy-sys">Assigned to <Nm k="staff" /></div>
            <div className="bubble out jy-reply">
              {REPLY_TEXT}
              <span className="time">
                10:44 <span className="ticks">✓✓</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const SLOTS = ['Sat 10:30', 'Sat 11:00', 'Sat 12:30', 'Sun 10:00']

function FormCalendar() {
  return (
    <div className="jy-form f-cal">
      <div className="jy-bar">
        <b><Nm k="customer" /></b>
        <span className="chip">AI assistant</span>
      </div>
      <div className="jy-book-body">
        <div className="bubble out jy-ai">
          Here are the open times with <Nm k="staff" /> this weekend. Tap the one that suits you.
          <span className="time">09:16</span>
        </div>
        <div className="jy-slots" role="list" aria-label="Open times offered in the chat">
          {SLOTS.map((s) => (
            <span key={s} role="listitem" className={s === 'Sat 11:00' ? 'jy-pick' : 'jy-slot'}>
              {s}
            </span>
          ))}
        </div>
        <div className="bubble in jy-chose">
          Sat 11:00
          <span className="time">09:17</span>
        </div>
      </div>
      <div className="jy-confirm">
        <span className="check">✓</span>
        <div>
          <b>Confirmed</b>
          <small>Saturday 15 Nov · 11:00 · with <Nm k="staff" /></small>
        </div>
      </div>
    </div>
  )
}

function FormRemind() {
  return (
    <div className="jy-form f-remind">
      <div className="jy-bar">
        <b><Nm k="customer" /></b>
        <span className="chip mint">Opted in</span>
      </div>
      <div className="jy-remind-body">
        <span className="jy-day">Friday</span>
        <div className="bubble out jy-r1">
          Reminder: your appointment is tomorrow, Saturday at 11:00 with <Nm k="staff" />. See you then!
          <span className="time">18:00</span>
        </div>
        <div className="jy-qr jy-r2">
          <span>See you there</span>
          <span>Reschedule</span>
        </div>
        <span className="jy-day jy-r3">Tuesday</span>
        <div className="bubble out jy-r4">
          Thanks for coming in, <Nm k="customer" />! Whenever you’d like your next appointment, just reply here.
          <span className="time">11:30</span>
        </div>
      </div>
    </div>
  )
}

function FormTile() {
  return (
    <div className="jy-form f-tile">
      <div className="jy-hello-head">
        <span className="avatar"><Ini k="customer" /></span>
        <div>
          <b><Nm k="customer" /></b>
          <small>Assigned to <Nm k="staff" /></small>
        </div>
      </div>
      <div className="jy-tile-tags">
        <span className="chip lime">Booked · Sat 11:00</span>
        <span className="chip mint">Opted in</span>
      </div>
    </div>
  )
}

function FormNext() {
  return (
    <div className="jy-form f-next">
      <i />
      <i />
      <i />
    </div>
  )
}

/* ------------------------------------------------------- workspace tiles -- */

function Tile({ k, x, y, children }: { k: string; x: number; y: number; children: ReactNode }) {
  return (
    <div className={`jy-tile t-${k}`} style={{ '--x': `${x}px`, '--y': `${y}px` } as React.CSSProperties}>
      {children}
    </div>
  )
}

function WorldTiles() {
  return (
    <>
      <Tile k="inbox" x={-310} y={-150}>
        <h4>
          Inbox <span className="chip warn">3 waiting</span>
        </h4>
        <ul>
          <li>
            <span className="avatar sm s"><Ini k="c2" /></span> <Nm k="c2" /> <small>9:15</small>
          </li>
          <li>
            <span className="avatar sm v"><Ini k="c3" /></span> <Nm k="c3" /> <small>Fri</small>
          </li>
          <li>
            <span className="avatar sm"><Ini k="c4" /></span> <Nm k="c4" /> <small>Thu</small>
          </li>
        </ul>
      </Tile>
      <Tile k="camp" x={310} y={-150}>
        <h4>
          Campaign <span className="chip">Draft</span>
        </h4>
        <p>New weekend slots</p>
        <dl>
          <dt>Opted-in audience</dt>
          <dd>412</dd>
          <dt>Cost before sending</dt>
          <dd><Cost412 /></dd>
        </dl>
      </Tile>
      <Tile k="convo" x={-310} y={150}>
        <h4>
          <Nm k="c3" /> <span className="chip violet">Instagram</span>
        </h4>
        <p>“Is the blue one back in stock?”</p>
        <span className="chip mint">Assigned to <Nm k="manager" /></span>
      </Tile>
      <Tile k="book" x={310} y={150}>
        <h4>Saturday</h4>
        <ul>
          <li>
            10:00 <small><Nm k="c2" /></small>
          </li>
          <li className="on">
            11:00 <small><Nm k="customer" /></small>
          </li>
          <li>
            12:30 <small><Nm k="c3" /></small>
          </li>
        </ul>
      </Tile>
      <Tile k="auto" x={0} y={205}>
        <h4>Automation</h4>
        <p>
          Booking confirmed <span aria-hidden>→</span> reminder a day before
        </p>
      </Tile>
    </>
  )
}

/* ------------------------------------------------------------------ copy -- */

interface Stage {
  key: string
  label: string
  word: string
  deva?: boolean
  copy: ReactNode
  chip?: { text: React.ReactNode; icon: React.ReactNode; pos: React.CSSProperties }
}

const CTAS = (
  <div className="hero-ctas">
    <a className="btn btn-lime" href={LINKS.trial}>
      Start free trial <span className="arrow">→</span>
    </a>
    <RLink className="btn btn-ghost" to="/pricing">
      See pricing
    </RLink>
  </div>
)

const STAGES: Stage[] = [
  {
    key: 'hello',
    label: 'Hello',
    word: 'Hello',
    copy: (
      <>
        <span className="eyebrow">
          <span className="dot" /> WhatsApp for your business
        </span>
        <h1>
          Turn everyday conversations into <span className="voice">lasting customer relationships.</span>
        </h1>
        <p className="lede">
          Raabta brings your WhatsApp conversations, campaigns and bookings onto one official number your whole
          team can share. Follow one hello to see how.
        </p>
        {CTAS}
        <p className="hero-note">14 days of Growth free · No card needed</p>
      </>
    ),
    chip: { text: 'Opted in via your join page', icon: '✓', pos: { left: '40%', top: '-58px' } },
  },
  {
    key: 'inbox',
    label: 'Inbox',
    word: 'Together',
    copy: (
      <>
        <span className="scene-num">
          <b>02</b> The shared inbox
        </span>
        <h2>
          It lands where the <span className="voice">whole team</span> can see it.
        </h2>
        <p className="lede">
          Every WhatsApp chat arrives in one inbox. Assign it to the right person, reply with a saved answer, and
          see who is still waiting.
        </p>
      </>
    ),
    chip: { text: <>Assigned to <Nm k="staff" /></>, icon: <Ini k="staff" />, pos: { left: '-60px', bottom: '36px' } },
  },
  {
    key: 'booking',
    label: 'Booking',
    word: 'Saturday',
    copy: (
      <>
        <span className="scene-num">
          <b>03</b> The booking
        </span>
        <h2>
          A question becomes <span className="voice">a booking.</span>
        </h2>
        <p className="lede">
          The assistant replies with the open times and the customer taps the one they want, right in the chat.
          Staff hours are respected, two people can’t take the same slot, and the confirmation goes out on its own.
        </p>
      </>
    ),
    chip: { text: 'Confirmation sent automatically', icon: '✓', pos: { left: '-40px', bottom: '-30px' } },
  },
  {
    key: 'followup',
    label: 'Follow-up',
    word: 'Again',
    copy: (
      <>
        <span className="scene-num">
          <b>04</b> The follow-up
        </span>
        <h2>
          The conversation <span className="voice">keeps going.</span>
        </h2>
        <p className="lede">
          A reminder goes out before the visit. Afterwards, follow up with people who opted in — and anyone who
          replies STOP is removed from every list.
        </p>
      </>
    ),
    chip: { text: 'Only to opted-in contacts', icon: '✓', pos: { right: '-48px', bottom: '40px' } },
  },
  {
    key: 'workspace',
    label: 'Workspace',
    word: 'राब्ता',
    deva: true,
    copy: (
      <>
        <span className="scene-num">
          <b>05</b> The workspace
        </span>
        <h2>
          One conversation, <span className="voice">in an organised whole.</span>
        </h2>
      </>
    ),
  },
]

const FINALE = (
  <>
    <h2>
      Every conversation <span className="voice">can go somewhere.</span>
    </h2>
    <div className="hero-ctas jy-finale-ctas">
      <a className="btn btn-lime" href={LINKS.trial}>
        Start free trial <span className="arrow">→</span>
      </a>
      <RLink className="btn btn-ghost" to="/product">
        Explore the product
      </RLink>
    </div>
  </>
)

const CHAPTERS = [...STAGES.map((s) => s.label), 'Somewhere']

/* Object sizes per form (unzoomed px). */
const SIZE = {
  hello: { width: 400, height: 136, borderRadius: '24px 24px 24px 6px' },
  inbox: { width: 560, height: 400, borderRadius: '22px 22px 22px 22px' },
  cal: { width: 420, height: 420, borderRadius: '22px 22px 22px 22px' },
  remind: { width: 380, height: 360, borderRadius: '24px 24px 24px 6px' },
  tile: { width: 250, height: 136, borderRadius: '18px 18px 18px 18px' },
  next: { width: 96, height: 50, borderRadius: '25px 25px 25px 6px' },
}

/* ----------------------------------------------------------------- story -- */

export default function Story() {
  const reduced = useReducedMotion()
  const roomy = useMedia('(min-width: 900px) and (min-height: 640px)')
  const pinned = roomy && !reduced
  const root = useRef<HTMLElement>(null)
  const jumpRef = useRef<(i: number) => void>(() => {})
  const [active, setActive] = useState(0)

  useGsap(
    root,
    () => {
      if (!pinned) {
        if (reduced) return
        gsap.utils.toArray<HTMLElement>('.jy-scene').forEach((el) => {
          gsap.from(el.children, {
            opacity: 0,
            y: 40,
            duration: 1,
            ease: 'expo.out',
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: 'top 80%', once: true },
          })
        })
        return
      }

      const q = gsap.utils.selector(root)
      const stage = q('.story-stage')[0] as HTMLElement
      const anchor = q('.jy-anchor')[0] as HTMLElement
      const obj = q('.jy-obj')[0]
      const form = (k: string) => q(`.f-${k}`)
      const copy = (i: number) => q(`.jy-copy[data-s="${i}"]`)
      const word = (i: number) => q(`.bigword[data-s="${i}"]`)
      const chip = (i: number) => q(`.jy-chip[data-s="${i}"]`)
      const zoom = () => parseFloat(getComputedStyle(anchor).zoom || '1') || 1
      /** Horizontal distance from the anchor's centre to the stage's centre, in anchor px. */
      const dx = () => {
        const a = anchor.getBoundingClientRect()
        const s = stage.getBoundingClientRect()
        return (s.left + s.width / 2 - (a.left + a.width / 2)) / zoom()
      }

      // Intro on load
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from(q('.jy-copy[data-s="0"] > *'), { opacity: 0, y: 34, duration: 1.1, stagger: 0.08 }, 0.1)
        .from(obj, { opacity: 0, y: 60, scale: 0.6, duration: 1.2 }, 0.35)
        .from(q('.f-hello p'), { opacity: 0, y: 10, duration: 0.8 }, 0.75)
        .from(chip(0), { opacity: 0, y: 20, scale: 0.9, duration: 0.9 }, 0.95)
        .from(word(0), { opacity: 0, xPercent: 6, duration: 1.6 }, 0.2)

      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } })
      const labels: number[] = []
      let t = 0

      const swap = (from: number, to: number, at: number) => {
        tl.to(copy(from), { autoAlpha: 0, y: -40, duration: 0.4, ease: 'power2.in' }, at)
        tl.fromTo(copy(to), { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out' }, at + 0.45)
        tl.to(word(from), { autoAlpha: 0, xPercent: -10, duration: 0.8, ease: 'none' }, at)
        tl.fromTo(word(to), { autoAlpha: 0, xPercent: 10 }, { autoAlpha: 1, xPercent: 0, duration: 0.9, ease: 'power1.out' }, at + 0.3)
        tl.to(chip(from), { autoAlpha: 0, y: -30, duration: 0.35 }, at)
      }
      const chipIn = (i: number, at: number) =>
        tl.fromTo(chip(i), { autoAlpha: 0, y: 24, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(2)' }, at)
      const morph = (from: string, to: string, size: object, at: number, dur = 1) => {
        tl.to(obj, { ...size, duration: dur, ease: 'power3.inOut' }, at)
        tl.to(form(from), { autoAlpha: 0, scale: 0.97, duration: 0.4, ease: 'power1.in' }, at + dur * 0.1)
        tl.fromTo(form(to), { autoAlpha: 0, scale: 1.04 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'power2.out' }, at + dur * 0.32)
      }

      // 0 · hello
      labels.push(t)
      t += 0.5

      // 0 → 1 · into the shared inbox
      swap(0, 1, t)
      morph('hello', 'inbox', SIZE.inbox, t)
      tl.from(q('.jy-hello-copy'), { y: -30, scale: 1.08, duration: 0.6, ease: 'power3.out' }, t + 0.5)
      tl.from(q('.jy-list li'), { opacity: 0, x: -14, stagger: 0.06, duration: 0.3 }, t + 0.6)
      t += 1.1
      labels.push(t)
      tl.from(q('.jy-assign'), { autoAlpha: 0, scale: 0.6, duration: 0.3, ease: 'back.out(2)' }, t)
      tl.from(q('.jy-sys'), { autoAlpha: 0, y: 8, duration: 0.3 }, t + 0.15)
      tl.from(q('.jy-assigned'), { autoAlpha: 0, scale: 0.6, duration: 0.3 }, t + 0.2)
      chipIn(1, t + 0.25)
      tl.from(q('.jy-reply'), { autoAlpha: 0, y: 24, scale: 0.9, transformOrigin: '100% 100%', duration: 0.45, ease: 'back.out(1.6)' }, t + 0.5)
      t += 1.2

      // 1 → 2 · the reply becomes a calendar
      swap(1, 2, t)
      morph('inbox', 'cal', SIZE.cal, t)
      tl.from(q('.jy-ai'), { autoAlpha: 0, y: 16, duration: 0.35, ease: 'power3.out' }, t + 0.5)
      tl.from(q('.jy-slots > span'), { opacity: 0, y: 10, stagger: 0.05, duration: 0.3 }, t + 0.7)
      t += 1.1
      labels.push(t)
      tl.from(q('.jy-pick'), { backgroundColor: '#f1eee6', color: '#10201a', scale: 1, duration: 0.3 }, t)
      tl.fromTo(q('.jy-pick'), { scale: 1 }, { scale: 1.12, duration: 0.15, yoyo: true, repeat: 1 }, t)
      tl.from(q('.jy-chose'), { autoAlpha: 0, y: 16, scale: 0.92, transformOrigin: '0% 100%', duration: 0.35, ease: 'back.out(1.6)' }, t + 0.3)
      tl.from(q('.jy-confirm'), { autoAlpha: 0, y: 30, duration: 0.45, ease: 'power3.out' }, t + 0.6)
      chipIn(2, t + 0.55)
      t += 1.2

      // 2 → 3 · back into a message: reminder, then follow-up
      swap(2, 3, t)
      morph('cal', 'remind', SIZE.remind, t)
      tl.from(q('.jy-r1'), { autoAlpha: 0, y: 20, duration: 0.4, ease: 'power3.out' }, t + 0.6)
      tl.from(q('.jy-r2'), { autoAlpha: 0, y: 10, duration: 0.3 }, t + 0.8)
      t += 1.1
      labels.push(t)
      tl.from(q('.jy-r3'), { autoAlpha: 0, duration: 0.25 }, t)
      tl.from(q('.jy-r4'), { autoAlpha: 0, y: 24, scale: 0.92, transformOrigin: '100% 100%', duration: 0.45, ease: 'back.out(1.6)' }, t + 0.15)
      chipIn(3, t + 0.4)
      t += 1.2

      // 3 → 4 · pull back: the thread becomes one tile in the workspace
      swap(3, 4, t)
      tl.to(q('.curtain.night'), { clipPath: 'inset(0% 0 0 0)', duration: 1, ease: 'power2.inOut' }, t)
      tl.to(q('.jy-rig'), { x: dx, y: 40, scale: 0.92, duration: 1.1, ease: 'power3.inOut' }, t)
      morph('remind', 'tile', SIZE.tile, t, 1.1)
      tl.to(q('.jy-illus'), { autoAlpha: 0, duration: 0.3 }, t)
      tl.from(
        q('.jy-tile'),
        {
          autoAlpha: 0,
          scale: 0.4,
          x: (_i: number, el: HTMLElement) => -parseFloat(el.style.getPropertyValue('--x')) * 0.8,
          y: (_i: number, el: HTMLElement) => -parseFloat(el.style.getPropertyValue('--y')) * 0.8,
          duration: 0.9,
          stagger: 0.07,
          ease: 'expo.out',
        },
        t + 0.55,
      )
      t += 1.6
      labels.push(t)
      t += 0.6

      // 4 → 5 · every conversation can go somewhere
      tl.to(copy(4), { autoAlpha: 0, y: -30, duration: 0.4, ease: 'power2.in' }, t)
      tl.to(q('.jy-tile'), { autoAlpha: 0.16, duration: 0.6 }, t)
      tl.to(word(4), { autoAlpha: 0.5, duration: 0.6 }, t)
      morph('tile', 'next', SIZE.next, t, 0.8)
      tl.to(obj, { y: -150, duration: 0.8, ease: 'power3.inOut' }, t)
      tl.fromTo(q('.jy-finale'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out' }, t + 0.4)
      t += 1
      labels.push(t)
      t += 0.5
      tl.set({}, {}, t)

      const total = tl.duration()
      const st = ScrollTrigger.create({
        trigger: stage,
        start: 'top top',
        end: () => '+=' + window.innerHeight * total * 0.55,
        pin: true,
        scrub: 0.7,
        animation: tl,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          gsap.set(q('.progress-bar'), { scaleX: self.progress })
          const now = self.progress * total
          let idx = 0
          labels.forEach((l, i) => {
            if (now >= l - 0.35) idx = i
          })
          setActive((a) => (a === idx ? a : idx))
        },
      })

      jumpRef.current = (i: number) => {
        const target = st.start + (labels[i] / total) * (st.end - st.start)
        const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: target + 2, behavior: smooth ? 'smooth' : 'auto' })
      }

      document.fonts?.ready.then(() => ScrollTrigger.refresh())
    },
    [pinned, reduced],
  )

  return (
    <section
      ref={root}
      className={`story jy ${pinned ? 'jy--pinned' : 'jy--static'}`}
      aria-label="The journey of a hello"
    >
      {pinned ? (
        <div className="story-stage">
          <div className="stage-bg" />
          <div className="curtain night" />
          <div className="bigwords" aria-hidden>
            {STAGES.map((s, i) => (
              <span key={s.key} data-s={i} className={`bigword ${s.deva ? 'deva light' : ''}`}>
                {s.word}
              </span>
            ))}
          </div>

          <div className="story-grid jy-grid">
            <div className="copy-stack">
              {STAGES.slice(0, 4).map((s, i) => (
                <div key={s.key} className="scene-copy jy-copy" data-s={i}>
                  {s.copy}
                </div>
              ))}
            </div>
            <div className="jy-anchor" aria-hidden>
              <div className="jy-rig">
                <div className="jy-world">
                  <WorldTiles />
                </div>
                <div className="jy-obj">
                  <div className="jy-clip">
                    <FormHello />
                    <FormInbox />
                    <FormCalendar />
                    <FormRemind />
                    <FormTile />
                    <FormNext />
                  </div>
                  {STAGES.map(
                    (s, i) =>
                      s.chip && (
                        <span key={s.key} className="float-chip jy-chip" data-s={i} style={s.chip.pos}>
                          <span className="check">{s.chip.icon}</span> {s.chip.text}
                        </span>
                      ),
                  )}
                </div>
              </div>
              <p className="jy-illus">Illustrative conversation · not a real customer</p>
            </div>
          </div>

          <div className="scene-copy jy-copy jy-top on-dark-scene" data-s={4}>
            {STAGES[4].copy}
          </div>
          <div className="jy-finale on-dark-scene">{FINALE}</div>

          <div className="progress-bar" aria-hidden />
          <div className="story-progress">
            <ol className="chapters" aria-label="Story chapters">
              {CHAPTERS.map((label, i) => (
                <li key={label}>
                  <button
                    type="button"
                    aria-current={active === i ? 'step' : undefined}
                    onClick={() => jumpRef.current(i)}
                  >
                    <span className="chip" aria-hidden>
                      0{i + 1} {label}
                    </span>
                    <span className="sr-only">
                      Chapter {i + 1}: {label}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <a className="skip-story" href="#after-story">
              Skip the story ↓
            </a>
          </div>
        </div>
      ) : (
        <div className="jy-static wrap">
          {STAGES.slice(0, 4).map((s, i) => (
            <div key={s.key} className="jy-scene">
              <div className="scene-copy">{s.copy}</div>
              <div className="jy-card-wrap">
                <div className={`jy-obj jy-card c-${s.key}`}>
                  {i === 0 && <FormHello />}
                  {i === 1 && <FormInbox />}
                  {i === 2 && <FormCalendar />}
                  {i === 3 && <FormRemind />}
                </div>
                <p className="jy-illus">Illustrative conversation · not a real customer</p>
              </div>
            </div>
          ))}
          <div className="jy-scene jy-scene--dark on-dark-scene">
            <div className="scene-copy">{STAGES[4].copy}</div>
            <div className="jy-world-static">
              <div className="jy-obj jy-card c-tile">
                <FormTile />
              </div>
              <WorldTiles />
            </div>
          </div>
          <div className="jy-scene jy-scene--dark jy-finale-static on-dark-scene">
            <div className="jy-obj jy-card c-next">
              <FormNext />
            </div>
            {FINALE}
          </div>
        </div>
      )}
    </section>
  )
}

/** The illustrative 412-recipient promotion, priced for the region */
function Cost412() {
  const r = useRegion()
  return <>{r.money(Math.round(412 * r.promo * 100) / 100)} {r.taxTag}</>
}
