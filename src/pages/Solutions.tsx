import { useRef } from 'react'
import { FinalCTA } from '../components/Chrome'
import { useReveals } from '../lib/motion'

type Msg = { from: 'in' | 'out'; text: string; time: string; buttons?: string[] }

interface Solution {
  id: string
  kicker: string
  title: React.ReactNode
  intro: string
  who: string[]
  moments: { title: string; text: string; feat: string }[]
  thread: { name: string; sub: string; initial: string; day: string; msgs: Msg[] }
}

const SOLUTIONS: Solution[] = [
  {
    id: 'retail',
    kicker: 'Retail & shops',
    title: (
      <>
        The shop on the corner, <span className="voice">in their pocket.</span>
      </>
    ),
    intro:
      'Customers already message you to ask about stock, prices and timings. Raabta gives the whole counter one inbox, and lets you tell regulars about new arrivals — only if they asked to hear.',
    who: ['Boutiques', 'Jewellers', 'Electronics', 'Gift & home stores'],
    moments: [
      {
        title: 'A QR code at the billing counter',
        text: 'Shoppers scan to join your list, so every future message has their consent on record.',
        feat: 'Join page & QR code · every plan',
      },
      {
        title: '“Is this back in stock?”',
        text: 'Questions from WhatsApp — and Instagram on Growth and Pro — land in one inbox your staff can share.',
        feat: 'Shared inbox',
      },
      {
        title: 'New arrivals for the people who care',
        text: 'Send to a saved group, test it on your own phone, and see the cost before you confirm.',
        feat: 'Campaigns · promotion ₹0.99 per message + GST',
      },
    ],
    thread: {
      name: 'Your shop',
      sub: 'Business account',
      initial: 'S',
      day: 'Today',
      msgs: [
        { from: 'out', time: '11:02', text: 'Hi Neha! The new festive collection is in store from today. Want us to keep your size aside?', buttons: ['Keep one aside', 'Not now'] },
        { from: 'in', time: '11:20', text: 'Keep one aside please! The green one, size M.' },
        { from: 'out', time: '11:22', text: 'Done — it\'s at the counter in your name till Sunday. 😊' },
      ],
    },
  },
  {
    id: 'studios',
    kicker: 'Studios & wellness',
    title: (
      <>
        Fewer “what time again?” <span className="voice">More full classes.</span>
      </>
    ),
    intro:
      'Salons, yoga and dance studios, spas and fitness spaces run on appointments. Let people book in the chat, and let reminders go out without anyone remembering to send them.',
    who: ['Salons', 'Yoga & dance', 'Spas', 'Fitness studios'],
    moments: [
      {
        title: 'Booking inside the chat',
        text: 'A customer asks about Saturday and picks an open slot without leaving WhatsApp.',
        feat: 'Bookings · every plan',
      },
      {
        title: 'A calendar per stylist or room',
        text: 'Staff hours and time off are respected, and two people can never take the same slot.',
        feat: '1 · 5 · unlimited calendars',
      },
      {
        title: 'Hold the slot with an advance',
        text: 'Take an advance through Razorpay for longer sessions so the slot is really theirs.',
        feat: 'Advance payments · Growth & Pro',
      },
    ],
    thread: {
      name: 'Your studio',
      sub: 'Business account',
      initial: 'Y',
      day: 'Friday',
      msgs: [
        { from: 'out', time: '18:00', text: 'Reminder: Sunrise Flow tomorrow at 7:00 am with Meera. See you on the mat!', buttons: ['See you there', 'Reschedule'] },
        { from: 'in', time: '18:05', text: 'See you there 🙏' },
      ],
    },
  },
  {
    id: 'clinics',
    kicker: 'Clinics & service businesses',
    title: (
      <>
        Appointments that <span className="voice">confirm themselves.</span>
      </>
    ),
    intro:
      'Clinics, diagnostic centres, repair services and home-service teams spend hours on the phone confirming visits. Move the routine to WhatsApp and keep your front desk for the people in front of them.',
    who: ['Clinics', 'Dental & physio', 'Repair services', 'Home services'],
    moments: [
      {
        title: 'Confirmations go out on their own',
        text: 'Every booking sends a confirmation, and a reminder follows before the visit.',
        feat: 'Utility messages · ₹0.13 each + GST',
      },
      {
        title: 'The front desk shares one number',
        text: 'Assign questions to the right person and see which patients or customers are still waiting.',
        feat: 'Shared inbox · assignment',
      },
      {
        title: 'Alerts from your own systems',
        text: 'Already have software that knows when a report or repair is ready? Send the WhatsApp alert from it.',
        feat: 'Order alerts API · Pro',
      },
    ],
    thread: {
      name: 'Your clinic',
      sub: 'Business account',
      initial: 'C',
      day: 'Today',
      msgs: [
        { from: 'out', time: '09:00', text: 'Your appointment is confirmed for Tue 25 Nov at 5:30 pm. We\'ll remind you the day before.' },
        { from: 'in', time: '09:12', text: 'Thank you. Is parking available?' },
        { from: 'out', time: '09:14', text: 'Yes — there\'s free parking behind the building. See you Tuesday!' },
      ],
    },
  },
  {
    id: 'coaches',
    kicker: 'Coaches & consultants',
    title: (
      <>
        Your practice, <span className="voice">without the admin.</span>
      </>
    ),
    intro:
      'Tutors, coaches, consultants and classes live on WhatsApp. Keep enquiries, sessions and updates to your students or clients organised in one place.',
    who: ['Coaching & classes', 'Tutors', 'Consultants'],
    moments: [
      {
        title: 'Discovery calls from your booking page',
        text: 'Share one link in your bio and let people pick a time that suits both of you.',
        feat: 'Booking page · every plan',
      },
      {
        title: 'Updates to the whole batch',
        text: 'Tell a saved group about a new batch or a changed timing, only if they subscribed.',
        feat: 'Broadcasts & segments',
      },
      {
        title: 'An assistant that answers at 10 pm',
        text: 'The AI assistant replies in the student’s own language, notes what they want and hands over to you when it should.',
        feat: 'AI assistant · 300 / 750 replies a month included',
      },
    ],
    thread: {
      name: 'Your practice',
      sub: 'Business account',
      initial: 'P',
      day: 'Monday',
      msgs: [
        { from: 'in', time: '20:10', text: 'Hi! Do you have a batch starting this month?' },
        { from: 'out', time: '20:12', text: 'Yes! The new weekend batch starts on 6 Dec. You can pick a free intro call here.', buttons: ['Book an intro call'] },
      ],
    },
  },
  {
    id: 'creators',
    kicker: 'Artists, performers & creators',
    title: (
      <>
        Turn followers into <span className="voice">bookings.</span>
      </>
    ),
    intro:
      'Musicians, DJs, photographers and creators get enquiries from Instagram comments, DMs and WhatsApp. Raabta catches every one, holds the date and sends the payment link.',
    who: ['Musicians & DJs', 'Photographers', 'Event artists', 'YouTubers'],
    moments: [
      {
        title: '“Comment BOOK and I’ll DM you”',
        text: 'Every matching comment gets a public thank-you and a DM with your link, optionally for followers only.',
        feat: 'Instagram comment offers · Growth · Pro',
      },
      {
        title: 'One booking per date, held for 72 hours',
        text: 'The AI notes the date, checks it against your bookings and holds it while you agree the details.',
        feat: 'AI assistant · enquiries & date holds',
      },
      {
        title: 'Quote, advance, confirmed',
        text: 'Build a quote from your rate card and send a Razorpay link. When the advance is paid, the booking confirms itself.',
        feat: 'Quotes & payment links · your own Razorpay',
      },
    ],
    thread: {
      name: 'Your studio',
      sub: 'Business account',
      initial: 'A',
      day: 'Friday',
      msgs: [
        { from: 'in', time: '19:05', text: 'Hi! Are you free for a sangeet on 14 Feb in Ludhiana?' },
        { from: 'out', time: '19:05', text: 'Thanks for asking! I’ve noted 14 Feb and the team will confirm shortly. Roughly how many guests?' },
        { from: 'in', time: '19:07', text: 'Around 200.' },
      ],
    },
  },
  {
    id: 'leads',
    kicker: 'Gyms, institutes & consultants',
    title: (
      <>
        Every lead, <span className="voice">followed up.</span>
      </>
    ),
    intro:
      'Gyms, coaching institutes and visa or education consultants win on follow-up. Every enquiry is captured, lands on your board and is followed up until a paid trial or a call is booked.',
    who: ['Gyms & fitness studios', 'Institutes & academies', 'Visa & education consultants'],
    moments: [
      {
        title: 'The AI captures the enquiry',
        text: 'It replies in the customer’s own language at any hour, or sends a WhatsApp form when they type ENQUIRY, and saves the details as a lead.',
        feat: 'AI assistant & WhatsApp Forms',
      },
      {
        title: 'It lands on your board',
        text: 'Every lead appears on the enquiry board with its full story, and the Today list shows who has waited too long.',
        feat: 'Enquiry board & Today list · every plan',
      },
      {
        title: 'Follow up to a trial or a call',
        text: 'Set a follow-up, send a payment link for a paid trial, or share your booking page for a call.',
        feat: 'Follow-ups, payment links & booking',
      },
    ],
    thread: {
      name: 'Your institute',
      sub: 'Business account',
      initial: 'I',
      day: 'Tuesday',
      msgs: [
        { from: 'in', time: '21:05', text: 'Hi, do you have a trial class this week?' },
        { from: 'out', time: '21:05', text: 'Yes! I’ve noted your details. Would you like to book a trial or a quick call with our counsellor?', buttons: ['Book a trial', 'Request a call'] },
      ],
    },
  },
]

function Thread({ t }: { t: Solution['thread'] }) {
  return (
    <div className="phone-thread mock" aria-label={`Illustrative WhatsApp conversation from ${t.name}`} role="img">
      <div className="screen">
        <div className="bar">
          <span className="avatar">{t.initial}</span>
          <div className="who">
            <b>{t.name}</b>
            <small>{t.sub} · illustrative</small>
          </div>
        </div>
        <div className="msgs">
          <span className="day">{t.day}</span>
          {t.msgs.map((m, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: m.from === 'out' ? 'flex-start' : 'flex-end' }}>
              <div className={`bubble ${m.from === 'out' ? 'in' : 'out'}`} style={{ maxWidth: '86%' }}>
                {m.text}
                <span className="time">{m.time}</span>
              </div>
              {m.buttons && (
                <div className="qr" style={{ width: '86%' }}>
                  {m.buttons.map((b) => (
                    <span key={b}>{b}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Solutions() {
  const ref = useRef<HTMLDivElement>(null)
  useReveals(ref)

  return (
    <div ref={ref}>
      <header className="page-hero">
        <div className="wrap">
          <span className="eyebrow" data-reveal>
            <span className="dot" /> Solutions
          </span>
          <h1 data-reveal data-delay="0.05">
            Made for businesses <span className="voice">people talk to.</span>
          </h1>
          <p className="lede" data-reveal data-delay="0.1">
            Shops, studios, clinics, coaches and creators all run on conversations. Here's how each one uses Raabta day to
            day. The chats shown are illustrative examples, not real customers.
          </p>
          <nav className="anchor-nav" aria-label="Business types" data-reveal data-delay="0.15">
            {SOLUTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.kicker}
              </a>
            ))}
          </nav>
        </div>
        <div className="ghost-word" aria-hidden data-speed="-0.15">
          Namaste
        </div>
      </header>

      <div className="wrap">
        {SOLUTIONS.map((s, i) => (
          <section key={s.id} id={s.id} className="solution" aria-labelledby={`${s.id}-t`}>
            <div className="solution-grid">
              <div style={{ order: i % 2 ? 2 : 0 }}>
                <span className="scene-num">
                  <b>0{i + 1}</b> {s.kicker}
                </span>
                <h2 id={`${s.id}-t`} data-reveal>
                  {s.title}
                </h2>
                <p className="lede" data-reveal>
                  {s.intro}
                </p>
                <div className="who" data-reveal>
                  {s.who.map((w) => (
                    <span key={w} className="chip">
                      {w}
                    </span>
                  ))}
                </div>
                <ol className="moments">
                  {s.moments.map((m) => (
                    <li key={m.title} data-reveal>
                      <div>
                        <b>{m.title}</b>
                        <p>{m.text}</p>
                        <span className="feat">{m.feat}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div data-reveal="scale">
                <Thread t={s.thread} />
              </div>
            </div>
          </section>
        ))}
      </div>

      <FinalCTA
        title={
          <>
            Your customers are <span className="voice">already</span> on WhatsApp.
          </>
        }
      />
    </div>
  )
}
