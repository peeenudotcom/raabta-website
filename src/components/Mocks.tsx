/**
 * Illustrative Raabta product UI. All names, messages and figures are invented
 * for demonstration; nothing here comes from a real workspace.
 * Default CSS state = the finished state, so these read correctly with motion off.
 * Class names prefixed `m-` are animation hooks for the home story timeline.
 */

import { Ini, Nm, useRegion } from '../lib/region'

export function HelloMock() {
  return (
    <div className="mock hello" aria-hidden>
      <div className="hello-phone m-phone">
        <div className="notch" />
        <div className="lock">
          <b>10:42</b>
          <span>Saturday, 15 November</span>
        </div>
      </div>
      <div className="hello-card ghost m-ghost">
        <div className="head">
          <span className="avatar sm s"><Ini k="c2" /></span>
          <div className="meta">
            <b><Nm k="c2" /></b>
          </div>
          <span className="when">9:15</span>
        </div>
        <p>Thank you! See you next week.</p>
      </div>
      <div className="hello-card m-hello">
        <div className="head">
          <span className="avatar"><Ini k="customer" /></span>
          <div className="meta">
            <b><Nm k="customer" /></b>
            <small>New conversation · WhatsApp</small>
          </div>
          <span className="when">now</span>
        </div>
        <p>Hi! Saw your post. Do you have a slot this Saturday? 🙂</p>
      </div>
    </div>
  )
}

export function InboxMock() {
  return (
    <div className="mock mock-window" aria-hidden>
      <div className="mock-chrome">
        <span className="lights"><i /><i /><i /></span>
        <span className="title">Inbox</span>
        <span className="crumb illus">Illustrative</span>
      </div>
      <div className="inbox">
        <div className="inbox-list">
          <div className="inbox-tabs">
            <span className="on">All</span>
            <span>Mine</span>
            <span>Waiting</span>
          </div>
          <div className="inbox-row on m-row-a">
            <span className="avatar"><Ini k="customer" /></span>
            <div className="txt">
              <b><Nm k="customer" /> <small>now</small></b>
              <p>Do you have a slot this Saturday?</p>
              <div className="tags">
                <span className="chip warn m-waiting">Waiting</span>
                <span className="chip mint m-assigned-tag"><Nm k="staff" /></span>
              </div>
            </div>
          </div>
          <div className="inbox-row">
            <span className="avatar s"><Ini k="c2" /></span>
            <div className="txt">
              <b><Nm k="c2" /> <small>9:15</small></b>
              <p>Thank you! See you next week.</p>
            </div>
          </div>
          <div className="inbox-row">
            <span className="avatar v"><Ini k="c3" /></span>
            <div className="txt">
              <b><Nm k="c3" /> <small>Fri</small></b>
              <p>Is the blue one back in stock?</p>
              <div className="tags">
                <span className="chip violet">Instagram</span>
              </div>
            </div>
          </div>
          <div className="inbox-row">
            <span className="avatar"><Ini k="c4" /></span>
            <div className="txt">
              <b><Nm k="c4" /> <small>Thu</small></b>
              <p>What are the fees for the course?</p>
            </div>
          </div>
        </div>
        <div className="thread">
          <div className="thread-head">
            <span className="avatar"><Ini k="customer" /></span>
            <div className="who">
              <b><Nm k="customer" /></b>
              <small>Opted in · via join page</small>
            </div>
            <div className="assign">
              <span className="assign-btn m-assign-btn">
                <span className="avatar sm v"><Ini k="staff" /></span> <Nm k="staff" />
              </span>
              <div className="assign-menu m-assign-menu">
                <div><span className="avatar sm s"><Ini k="manager" /></span> <Nm k="manager" /></div>
                <div className="on"><span className="avatar sm v"><Ini k="staff" /></span> <Nm k="staff" /></div>
                <div><span className="avatar sm">D</span> Dev</div>
              </div>
            </div>
          </div>
          <div className="thread-body">
            <div className="bubble in m-msg-in">
              Hi! Saw your post. Do you have a slot this Saturday? 🙂
              <span className="time">10:42</span>
            </div>
            <div className="sys-note m-sys"><Nm k="manager" /> assigned this to <Nm k="staff" /></div>
            <div className="typing m-typing" style={{ alignSelf: 'flex-end' }}>
              <i /><i /><i />
            </div>
            <div className="bubble out m-msg-out">
              Hi <Nm k="customer" />! Yes — Saturday has 11:00 and 4:30 open. Shall I book one for you?
              <span className="saved-tag">Saved reply · /saturday</span>
              <span className="time">10:44 <span className="ticks">✓✓</span></span>
            </div>
          </div>
          <div className="composer">
            Type <kbd>/</kbd> for saved replies
            <span className="send">➤</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function CampaignMock() {
  const r = useRegion()
  const recipients = 412
  return (
    <div className="mock mock-window" aria-hidden>
      <div className="mock-chrome">
        <span className="lights"><i /><i /><i /></span>
        <span className="title">New campaign</span>
        <span className="crumb illus">Illustrative figures</span>
      </div>
      <div className="campaign">
        <div className="steps">
          <span className="done m-step1">1 Message</span>
          <span className="done m-step2">2 Audience</span>
          <span className="on m-step3">3 Review</span>
        </div>
        <div className="camp-grid">
          <div className="panel m-panel-msg">
            <h4>Message</h4>
            <div className="tpl">
              Hi <span className="var">{'{{name}}'}</span>, our {r.festival} week slots are now open. Want us
              to hold one for you?
              <span className="stop">Reply STOP to unsubscribe</span>
              <div className="btnrow">
                <span>Book a slot</span>
                <span>Not now</span>
              </div>
            </div>
          </div>
          <div className="panel m-panel-aud">
            <h4>Audience</h4>
            <div className="seg on m-seg">
              <span className="radio" /> Regulars <span className="n">412 subscribed</span>
            </div>
            <div className="seg">
              <span className="radio" /> Everyone <span className="n">1,204</span>
            </div>
            <div className="rule m-rule">
              <span className="check">✓</span> Only people who opted in
            </div>
            <div className="rule m-rule">
              <span className="check">✓</span> Anyone who replied STOP is left out
            </div>
          </div>
        </div>
        <div className="test-sent m-test">
          <span className="check">✓</span> Test message sent to your own number first
        </div>
        <div className="review m-review">
          <div>
            <small>Recipients</small>
            <b>{recipients}</b>
          </div>
          <div>
            <small>Type</small>
            <b>{r.pilot ? 'Promotion' : `Promotion · ${r.money(r.promo)}`}</b>
          </div>
          <div>
            <small>{r.pilot ? 'Cost' : `Cost, ${r.tax.inclusive ? 'inc.' : 'before'} ${r.tax.name}`}</small>
            <b>{r.pilot ? 'Shown first' : r.money(Math.round(recipients * r.promo * 100) / 100)}</b>
          </div>
          <span className="go m-go">Confirm &amp; send</span>
        </div>
      </div>
    </div>
  )
}

export function BookingMock() {
  return (
    <div className="mock mock-window" aria-hidden>
      <div className="mock-chrome">
        <span className="lights"><i /><i /><i /></span>
        <span className="title">Bookings</span>
        <span className="crumb illus">Illustrative</span>
      </div>
      <div className="booking">
        <div className="booking-chat">
          <div className="bubble in m-b-in">
            Saturday works! Haircut with <Nm k="staff" />, please.
            <span className="time">10:46</span>
          </div>
          <div className="slot-card m-slots">
            <b>Choose a time</b>
            <small>Haircut · <Nm k="staff" /> · Sat 22 Nov</small>
            <div className="slots">
              <span>10:00</span>
              <span className="m-pick pick">11:00</span>
              <span className="taken">12:30</span>
              <span>14:00</span>
              <span>16:30</span>
              <span className="taken">17:30</span>
            </div>
          </div>
          <div className="confirm m-confirm">
            <b><span className="check">✓</span> You're booked</b>
            Sat 22 Nov, 11:00 with <Nm k="staff" />. We'll send a reminder the day before.
          </div>
        </div>
        <div className="cal">
          <div className="cal-head">
            <b><Nm k="staff" /> · this week</b>
            <span className="chip mint">1 calendar per person</span>
          </div>
          <div className="cal-grid">
            <span />
            <span className="d">Wed</span>
            <span className="d">Thu</span>
            <span className="d">Fri</span>
            <span className="d today">Sat</span>
            <span className="h">10:00</span>
            <span className="c"><span className="ev">Colour</span></span>
            <span className="c" />
            <span className="c"><span className="ev tall">Bridal trial</span></span>
            <span className="c" />
            <span className="h">11:00</span>
            <span className="c" />
            <span className="c"><span className="ev">Trim</span></span>
            <span className="c" />
            <span className="c m-cal-cell"><span className="ev new m-new-ev"><Nm k="customer" /> · Haircut</span></span>
            <span className="h">12:30</span>
            <span className="c"><span className="ev">Spa</span></span>
            <span className="c" />
            <span className="c" />
            <span className="c"><span className="ev">Booked</span></span>
            <span className="h">14:00</span>
            <span className="c" />
            <span className="c"><span className="ev">Colour</span></span>
            <span className="c" />
            <span className="c" />
            <span className="h">16:30</span>
            <span className="c" />
            <span className="c" />
            <span className="c"><span className="ev">Trim</span></span>
            <span className="c" />
          </div>
        </div>
        <svg className="booking-link" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            className="m-link"
            d="M 26 40 C 45 40, 55 32, 88 33"
            fill="none"
            stroke="var(--lime-deep)"
            strokeWidth="0.5"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="0"
          />
        </svg>
      </div>
    </div>
  )
}

export function EcosystemMock() {
  return (
    <div className="mock eco" aria-hidden>
      <div className="eco-tile eco-flow m-eco-flow">
        <h4>
          Automation <span className="chip mint">Growth &amp; Pro</span>
        </h4>
        <div className="flow-step">
          <span className="ic">⚡</span>
          <div>
            <small>When</small>A booking is confirmed
          </div>
        </div>
        <div className="flow-line" />
        <div className="flow-step">
          <span className="ic">⏱</span>
          <div>
            <small>Then</small>Send a reminder the day before
          </div>
        </div>
        <div className="flow-line" />
        <div className="flow-step">
          <span className="ic">↩</span>
          <div>
            <small>Chatbot flow</small>Answer the usual questions
          </div>
        </div>
      </div>
      <div className="eco-tile eco-ai m-eco-ai">
        <h4>
          AI-assisted reply <span className="chip lime">Draft</span>
        </h4>
        <div className="sugg">
          We're open till 8 pm today. Would you like me to book you in for this evening?
        </div>
        <div className="acts">
          <span>Use</span>
          <span>Edit</span>
          <span>Discard</span>
        </div>
      </div>
      <div className="eco-tile eco-stats m-eco-stats">
        <h4>
          Campaign results <span className="chip">Illustrative</span>
        </h4>
        <div className="bars">
          <div>Sent<i style={{ width: '100%' }} /></div>
          <div>Delivered<i style={{ width: '94%' }} /></div>
          <div>Read<i style={{ width: '72%' }} /></div>
          <div>Replied<i style={{ width: '31%' }} /></div>
        </div>
      </div>
      <div className="eco-tile eco-mini m-eco-mini">
        <h4>Today</h4>
        <div className="mini-row">
          <span className="avatar sm v"><Ini k="staff" /></span> <Nm k="staff" />'s chats <span className="chip warn">2 waiting</span>
        </div>
        <div className="mini-row">
          <span className="avatar sm">⏰</span> Reminders <span className="chip mint">Scheduled</span>
        </div>
        <div className="mini-row">
          <span className="avatar sm s">📣</span> <FestivalName /> campaign <span className="chip">Sent</span>
        </div>
      </div>
    </div>
  )
}

/** Illustrative AI exchange in Hinglish: records the request, leaves confirming to the team. */
const AI_CHAT = {
  in: {
    who: 'Kavya',
    ask: 'Hi! 14 Feb ko wedding ke liye available ho?',
    reply: 'Namaste Kavya! 14 Feb ki enquiry note kar li hai. Team aapko jaldi confirm karegi. Venue kis city mein hai?',
    answer: 'Ludhiana, around 200 guests.',
    lead: 'Kavya · Wedding · 14 Feb · Ludhiana · 200 guests',
  },
  // Australia: a diaspora caterer, the AI answering in the customer's own Hinglish
  au: {
    who: 'Harpreet',
    ask: 'Hi! 14 Feb ko engagement party ke liye catering available hai?',
    reply: 'Namaste Harpreet! 14 Feb ki enquiry note kar li hai. Team jaldi confirm karegi. Party kis suburb mein hai?',
    answer: 'Harris Park, around 80 guests.',
    lead: 'Harpreet · Catering · 14 Feb · Harris Park · 80 guests',
  },
}

export function AiMock() {
  const c = AI_CHAT[useRegion().id]
  return (
    <div className="mock mock-window" aria-hidden>
      <div className="mock-chrome">
        <span className="lights">
          <i />
          <i />
          <i />
        </span>
        <span className="title">{c.who} · WhatsApp</span>
        <span className="crumb illus">Illustrative</span>
      </div>
      <div className="ai-mock">
        <div className="bubble in">
          {c.ask}
          <span className="time">21:40</span>
        </div>
        <div className="bubble out">
          <span className="ai-tag">AI</span> {c.reply}
          <span className="time">21:40</span>
        </div>
        <div className="bubble in">
          {c.answer}
          <span className="time">21:41</span>
        </div>
        <div className="ai-lead">
          <b>New enquiry captured</b>
          <small>{c.lead}</small>
        </div>
      </div>
    </div>
  )
}

function FestivalName() {
  const f = useRegion().festival
  return <>{f[0].toUpperCase() + f.slice(1)}</>
}

export function FormsMock() {
  const r = useRegion()
  const budget = r.id === 'au' ? 'A$1,500 – A$3,000' : '₹15,000 – ₹25,000'
  return (
    <div className="mock mock-window" aria-hidden>
      <div className="mock-chrome">
        <span className="lights"><i /><i /><i /></span>
        <span className="title">WhatsApp Forms</span>
        <span className="crumb illus">Illustrative</span>
      </div>
      <div className="fm">
        <div className="fm-chat">
          <div className="bubble out fm-s1">
            ENQUIRY
            <span className="time">11:02</span>
          </div>
          <div className="bubble in fm-s2">
            Happy to help! Tell us a little about what you need.
            <span className="fm-open">Open form</span>
          </div>
          <div className="fm-sheet fm-s3">
            <b>Your enquiry</b>
            <label>
              Name <span className="fm-field fm-type"><Nm k="lead" /></span>
            </label>
            <label>
              Looking for
              <span className="fm-chips">
                <span>Website</span>
                <span className="on">WhatsApp setup</span>
                <span>Both</span>
              </span>
            </label>
            <label>
              Budget <span className="fm-field fm-type fm-d2">{budget}</span>
            </label>
            <span className="fm-send">Send</span>
          </div>
        </div>
        <div className="fm-flow">
          <small>Answers go straight to work</small>
          {[
            [`Saved to ${r.people.lead}’s record`, 'Contact'],
            ['New enquiry on the board', 'Enquiries'],
            ['Alert sent to the team', 'WhatsApp'],
            ['Added to the spreadsheet', 'Download'],
          ].map(([t, k], i) => (
            <div key={t} className={`fm-step fm-k${i}`}>
              <span className="check">✓</span>
              <span>
                <b>{t}</b>
                <em>{k}</em>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
