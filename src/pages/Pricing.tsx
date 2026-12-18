import { useLayoutEffect, useRef, useState } from 'react'
import { FinalCTA } from '../components/Chrome'
import { useReveals } from '../lib/motion'
import { faqFor } from '../lib/faq'
import { LINKS, MATRIX, PLANS, TRIAL } from '../lib/site'
import { PrimaryCta } from '../components/Cta'
import { useRegion } from '../lib/region'

type Cycle = 'monthly' | 'yearly'

function BillingToggle({ cycle, setCycle }: { cycle: Cycle; setCycle: (c: Cycle) => void }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [pill, setPill] = useState({ left: 5, width: 0 })
  useLayoutEffect(() => {
    const measure = () => {
      const btn = wrap.current?.querySelector<HTMLButtonElement>(`[data-c="${cycle}"]`)
      if (btn) setPill({ left: btn.offsetLeft, width: btn.offsetWidth })
    }
    measure()
    document.fonts?.ready.then(measure)
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [cycle])
  return (
    <div className="billing-toggle" ref={wrap} role="group" aria-label="Billing period">
      <span className="pill" style={{ left: pill.left, width: pill.width }} aria-hidden />
      <button type="button" data-c="monthly" aria-pressed={cycle === 'monthly'} onClick={() => setCycle('monthly')}>
        Monthly
      </button>
      <button type="button" data-c="yearly" aria-pressed={cycle === 'yearly'} onClick={() => setCycle('yearly')}>
        Yearly <span className="save">2 months free</span>
      </button>
    </div>
  )
}

/** Prices never animate: what you read on the first frame is the price. */
function Amount({ value }: { value: number }) {
  const r = useRegion()
  return (
    <b>
      {/* India shows the bare number as before; Australia needs A$ so it isn't read as US dollars */}
      {r.id === 'au' && <small className="amount-cur">{r.symbol}</small>}
      {r.num(value)}
    </b>
  )
}

function CostCalculator() {
  const [count, setCount] = useState(500)
  const [type, setType] = useState<'promo' | 'utility'>('promo')
  const r = useRegion()
  const rate = type === 'promo' ? r.promo : r.utility
  const cents = (n: number) => r.money(Math.round(n * 100) / 100)
  // India: GST is added on top. Australia: prices already include GST, so it is the part inside the total.
  const total = r.tax.inclusive ? count * rate : count * rate * (1 + r.tax.rate)
  const gst = r.tax.inclusive ? total - total / (1 + r.tax.rate) : count * rate * r.tax.rate
  const base = total - gst
  return (
    <div className="calc">
      <label htmlFor="calc-range">
        Estimate a campaign <span style={{ opacity: 0.7 }}>— illustrative, using the published rates</span>
      </label>
      <div className="calc-row">
        <input
          id="calc-range"
          type="range"
          min={50}
          max={5000}
          step={50}
          value={Math.min(count, 5000)}
          onChange={(e) => setCount(Number(e.target.value))}
          aria-valuetext={`${count} recipients`}
        />
        <input
          className="calc-qty"
          type="number"
          inputMode="numeric"
          min={1}
          max={100000}
          value={count}
          onChange={(e) => setCount(Math.max(0, Math.min(100000, Math.floor(Number(e.target.value) || 0))))}
          aria-label="Number of messages"
        />
      </div>
      <div className="calc-row" role="radiogroup" aria-label="Message type" style={{ marginTop: 12 }}>
        <label style={{ display: 'inline-flex', gap: 8, alignItems: 'center', margin: 0 }}>
          <input type="radio" name="mt" checked={type === 'promo'} onChange={() => setType('promo')} /> Promotion ({r.money(r.promo)})
        </label>
        <label style={{ display: 'inline-flex', gap: 8, alignItems: 'center', margin: 0 }}>
          <input type="radio" name="mt" checked={type === 'utility'} onChange={() => setType('utility')} /> Reminder or update ({r.money(r.utility)})
        </label>
      </div>
      <div className="calc-out" aria-live="polite">
        <p className="calc-total">
          <b>{cents(total)}</b> including GST
        </p>
        <p>
          {r.num(count)} {type === 'promo' ? 'promotional' : 'reminder or update'} messages ·{' '}
          {r.tax.inclusive
            ? `includes ${cents(gst)} GST`
            : `${cents(base)} messaging + ${cents(gst)} GST`}
        </p>
        <p className="calc-note">
          Messaging only, plan billed separately. Messages WhatsApp can’t deliver are refunded; opted-out contacts are
          never sent to.
        </p>
      </div>
    </div>
  )
}

export default function Pricing() {
  const ref = useRef<HTMLDivElement>(null)
  const [cycle, setCycle] = useState<Cycle>('monthly')
  const r = useRegion()
  const au = r.tax.inclusive
  const withTax = (n: number) => r.money(Math.round(n * (100 + r.tax.rate * 100)) / 100)
  useReveals(ref)

  return (
    <div ref={ref}>
      <header className="page-hero">
        <div className="wrap">
          <span className="eyebrow" data-reveal>
            <span className="dot" /> Pricing
          </span>
          <h1 data-reveal data-delay="0.05">
            Pay for the plan. <span className="voice">Messages at cost + 15%.</span>
          </h1>
          <p className="lede" data-reveal data-delay="0.1">
            {r.pilot
              ? 'Raabta is in a small pilot in Australia. Plans and features are the same everywhere; your plan, setup and AUD pricing are agreed with you on a call before anything is billed.'
              : 'Software is priced monthly or yearly. Messages are paid from a wallet you top up in the app, or billed to your own card by Meta. Every price is in Indian rupees and before 18% GST.'}
          </p>
          {!r.pilot && (
            <div data-reveal data-delay="0.15">
              <BillingToggle cycle={cycle} setCycle={setCycle} />
            </div>
          )}
        </div>
        {!r.pilot && (
          <div className="ghost-word" aria-hidden data-speed="-0.15">
            {r.symbol}
          </div>
        )}
      </header>

      <section className="wrap" aria-label="Plans" style={{ paddingBottom: 'clamp(70px, 9vw, 120px)' }}>
        <p className="plans-note" data-reveal>
          {r.pilot ? (
            <>
              <b>The Australian pilot is set up with you.</b> Book a call and we’ll confirm the right plan, your AUD
              pricing and how your WhatsApp number connects.{' '}
              <a href="#faq">Pilot details</a>
            </>
          ) : (
            <>
              <b>Every trial starts on Growth for 14 days.</b> Choose your plan afterwards. No card needed, and you keep
              your WhatsApp number.{' '}
              <a href="#faq">Trial details</a>
            </>
          )}
        </p>
        <div className="plans">
          {PLANS.map((p, i) => {
            const rp = r.prices[p.id]
            const price = cycle === 'monthly' ? rp.monthly : rp.yearly
            return (
              <article key={p.id} className={`plan ${p.popular ? 'pop' : ''}`} data-reveal data-delay={i * 0.08} aria-labelledby={`plan-${p.id}`}>
                {p.popular && <span className="chip lime badge">Most popular</span>}
                <h3 id={`plan-${p.id}`}>{p.name}</h3>
                <p className="for">{p.for}</p>
                {r.pilot ? (
                  <>
                    <div className="amount">
                      <b className="amount-pilot">Pilot</b>
                    </div>
                    <p className="sub">AUD pricing confirmed on your call</p>
                  </>
                ) : (
                  <>
                <div className="amount">
                  <Amount value={price} />
                  <span>
                    {cycle === 'monthly' ? '/ month' : '/ year'} {r.taxTag}
                  </span>
                </div>
                <p className="sub">
                  {au
                    ? cycle === 'monthly'
                      ? `Billed monthly in AUD · ${r.money(rp.monthly * 12)} over a year`
                      : `Two months free · works out at ${r.money(Math.round((rp.yearly / 12) * 100) / 100)} a month`
                    : cycle === 'monthly'
                      ? `${withTax(rp.monthly)} a month with GST`
                      : `Two months free · ${withTax(rp.yearly)} a year with GST`}
                </p>
                  </>
                )}
                <PrimaryCta className={`btn ${p.popular ? 'btn-lime' : ''}`} where={`pricing-${p.id}`} />
                <dl>
                  {p.limits.map((l) => (
                    <div key={l.label} style={{ display: 'contents' }}>
                      <dt>{l.label}</dt>
                      <dd>
                        {l.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <ul>
                  {p.includes.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
        <p style={{ marginTop: 22, color: 'var(--muted)', fontSize: 15, maxWidth: '60em' }}>
          {r.pilot ? (
            <>
              Pilot businesses get the same plans shown here, set up with our team. Pricing, billing and any setup fee
              are agreed in AUD before you pay anything.
            </>
          ) : (
            <>
              Every trial gets 14 days of everything in Growth, with {TRIAL.aiReplies} AI replies, up to{' '}
              {TRIAL.contacts} contacts and {TRIAL.logins} team logins. No card needed. WhatsApp’s own message charges
              still apply to anything you send. When it ends nothing is deleted; sending simply pauses until you pick a
              plan. Done-for-you setup is {r.money(r.setupFee)} once, and free on any yearly plan.
            </>
          )}
        </p>
        <div className="three-things" data-reveal>
          <h2>Three different things</h2>
          <dl>
            <div>
              <dt>Your plan</dt>
              <dd>Starter, Growth or Pro: what you can use.</dd>
            </div>
            <div>
              <dt>Your wallet</dt>
              <dd>What your messages cost, topped up in the app.</dd>
            </div>
            <div>
              <dt>WhatsApp’s daily limit</dt>
              <dd>Set by Meta, not Raabta. It starts low and grows as your number keeps a good record.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section on-dark" aria-labelledby="msg-title">
        <div className="wrap rates">
          <div>
            <span className="eyebrow">
              <span className="dot" /> What messages cost
            </span>
            <h2 id="msg-title" style={{ fontSize: 'clamp(40px, 5vw, 80px)', margin: '16px 0 20px' }} data-reveal>
              WhatsApp's own rate, <span className="voice" style={{ color: 'var(--lime)' }}>plus 15%.</span>
            </h2>
            <p className="lede" data-reveal>
              Pay Meta your way. Through a Raabta wallet we manage for you, messages cost WhatsApp’s own rate plus
              15%, are charged when sent, and are refunded automatically if WhatsApp can’t deliver them. Or Meta bills
              your own card directly at its own rate. Either way you see a campaign’s cost before you confirm.
            </p>
            {r.pilot ? (
              <p className="lede" data-reveal>
                WhatsApp’s Australian rates differ from other countries. We’ll walk you through the current rates, in
                AUD, on your call, and the app shows each campaign’s cost before you send it.
              </p>
            ) : (
              <CostCalculator />
            )}
          </div>
          {!r.pilot && (
          <div>
            <ul className="rate-table">
              {r.rates.map((x) => (
                <li key={x.type} data-reveal>
                  <div>
                    <b>{x.type}</b>
                    <small>{x.meta}</small>
                    {x.note && <small className="rate-note">{x.note}</small>}
                  </div>
                  <span className={x.price.length > 8 ? 'long' : ''}>{x.price}</span>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: 14, fontSize: 14, color: 'rgba(244,239,228,.6)' }}>
              {au ? 'Per message, in AUD, GST included.' : 'Per message, before 18% GST.'} Free replies are per
              number, per month.
            </p>
          </div>
          )}
        </div>
      </section>

      <section className="section" aria-labelledby="matrix-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="matrix-title" data-reveal>
              Compare <span className="voice">every plan.</span>
            </h2>
            <p className="lede" data-reveal>
              Every plan includes the shared inbox, campaigns and bookings. Bigger plans add people, calendars,
              automation and AI.
            </p>
          </div>
          <p className="matrix-cue" aria-hidden>
            Swipe the table to see all three plans <span className="arrow">→</span>
          </p>
          <div className="matrix-wrap" data-reveal tabIndex={0} role="region" aria-label="Plan comparison table, scrolls sideways">
            <table className="matrix">
              <caption>Plan features and limits.</caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Starter</th>
                  <th scope="col" className="col-pop">Growth</th>
                  <th scope="col">Pro</th>
                </tr>
              </thead>
              <tbody>
                {MATRIX.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row">{row.feature}</th>
                    {(['starter', 'growth', 'pro'] as const).map((k) => {
                      const v = row[k]
                      return (
                        <td key={k} className={k === 'growth' ? 'col-pop' : ''}>
                          {v === true ? (
                            <span className="yes" aria-label="Included">✓</span>
                          ) : v === false ? (
                            <span className="no" aria-label="Not included">—</span>
                          ) : (
                            v
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="fine-title">
        <div className="wrap">
          <h2 id="fine-title" className="sr-only">
            The details
          </h2>
          <div className="notes">
            <div className="note" data-reveal>
              <h3>{au ? 'Pricing and GST' : 'GST'}</h3>
              {au ? (
                <>
                  <p>During the pilot, your plan price, setup and how GST applies are agreed with you in writing before you pay anything.</p>
                </>
              ) : (
                <>
                  <p>Prices are in Indian rupees and exclude GST. 18% GST is added to plans and to wallet top-ups at checkout.</p>
                  <p>For example, Starter with GST comes to {withTax(r.prices.starter.monthly)} a month.</p>
                </>
              )}
            </div>
            <div className="note" data-reveal data-delay="0.06">
              <h3>How contacts are counted</h3>
              <p>Only people who are currently subscribed count towards your plan. Anyone who has opted out doesn't.</p>
            </div>
            <div className="note" data-reveal>
              <h3>Changing or cancelling</h3>
              <p>Pay monthly or yearly and stop any time — no notice period, no cancellation fee.</p>
              <p>
                <a className="text-link" href={LINKS.refunds}>
                  Read the refunds &amp; cancellation policy
                </a>
              </p>
            </div>
            <div className="note" data-reveal data-delay="0.06">
              <h3>Plan limits</h3>
              <p>
                Limits cover contacts, team logins, booking calendars and included AI replies. Message charges are
                separate and come from your wallet.
              </p>
              <p>
                <a className="text-link" href={LINKS.pricingDetails}>
                  See the full pricing page
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="faq" style={{ paddingTop: 0 }} aria-labelledby="faq-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="faq-title" data-reveal>
              Questions, <span className="voice">answered.</span>
            </h2>
          </div>
          <div className="faq" data-reveal>
            {faqFor(r).map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        title={
          <>
            {r.pilot ? (
              <>
                Join the <span className="voice">Australian</span> pilot.
              </>
            ) : (
              <>
                Try Growth <span className="voice">free</span> for 14 days.
              </>
            )}
          </>
        }
      />
    </div>
  )
}
