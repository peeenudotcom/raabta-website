import { useRef } from 'react'
import { useReveals } from '../lib/motion'
import { LINKS } from '../lib/site'
import { PrimaryCta } from '../components/Cta'
import { useRegion } from '../lib/region'

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { pilot } = useRegion()
  useReveals(ref)

  return (
    <div ref={ref}>
      <header className="page-hero">
        <div className="wrap">
          <span className="eyebrow" data-reveal>
            <span className="dot" /> About &amp; contact
          </span>
          <h1 data-reveal data-delay="0.05">
            <span className="voice">Raabta</span> means connection.
          </h1>
          <p className="lede" data-reveal data-delay="0.1">
            राब्ता — a bond, a link between people. We build software that helps small businesses keep that bond
            with their customers, one welcome conversation at a time.
          </p>
        </div>
        <div className="ghost-word" aria-hidden data-speed="-0.15" style={{ fontFamily: 'var(--f-deva)' }}>
          राब्ता
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="who-title">
        <div className="wrap about-grid">
          <div>
            <h2 id="who-title" className="sr-only">
              Who we are
            </h2>
            <p className="big" data-reveal>
              Built and operated in India by <span className="voice">a small team</span> — for the shops, studios,
              clinics and coaches whose customers already live on WhatsApp.
            </p>
          </div>
          <div data-reveal data-delay="0.1">
            <dl className="facts">
              <dt>Operated by</dt>
              <dd>Sukhija Techno Aid, trading as TARAHUT</dd>
              <dt>Based in</dt>
              <dd>Kotkapura, Punjab, India</dd>
              <dt>Runs on</dt>
              <dd>The official WhatsApp Business API</dd>
              <dt>Data</dt>
              <dd>Hosted in the AWS Mumbai region</dd>
              <dt>Payments</dt>
              <dd>Razorpay</dd>
            </dl>
          </div>
        </div>
      </section>

      <section className="section on-dark" aria-labelledby="consent-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="consent-title" data-reveal>
              Our approach to <span className="voice">consent.</span>
            </h2>
            <p className="lede" data-reveal>
              A WhatsApp message lands in the same place as messages from family. That's a privilege, so Raabta is
              designed to send only what people asked for.
            </p>
          </div>
          <ol className="principles">
            <li data-reveal>
              <div>
                <h3>Opt-in first, with proof</h3>
                <p>
                  Every contact carries a record of how they joined — for example your join page or QR code. We don't
                  support purchased lists.
                </p>
              </div>
            </li>
            <li data-reveal>
              <div>
                <h3>Your phone book is not an audience</h3>
                <p>Numbers synced from your phone are never added to a broadcast.</p>
              </div>
            </li>
            <li data-reveal>
              <div>
                <h3>Leaving is one word</h3>
                <p>
                  Anyone who replies STOP is removed from every list. Opted-out people are never sent to, and they
                  don't count towards your plan.
                </p>
              </div>
            </li>
            <li data-reveal>
              <div>
                <h3>Clear costs, no surprises</h3>
                <p>
                  You see what a campaign will cost before you send it. Messages are charged when sent, and refunded
                  automatically if WhatsApp can't deliver them.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="contact-card" data-reveal="scale">
            <div>
              <h2 id="contact-title">Talk to a person.</h2>
              <p style={{ marginTop: 14, fontSize: 18, maxWidth: '30em' }}>
                Questions about setup, billing or privacy? Our contact page has the details, and we reply within one
                working day.
              </p>
            </div>
            <div className="acts">
              <a className="btn" href={LINKS.contact}>
                Go to the contact page <span className="arrow">→</span>
              </a>
              <PrimaryCta
                className="btn btn-ghost"
                arrow={false}
                label={pilot ? 'Or book a call' : 'Or start a free trial'}
                where="about"
              />
            </div>
          </div>
          <div style={{ marginTop: 40 }}>
            <p style={{ color: 'var(--muted)', fontSize: 15 }}>Legal</p>
            <div className="legal-links">
              <a className="btn btn-ghost btn-sm" href={LINKS.privacy}>Privacy policy</a>
              <a className="btn btn-ghost btn-sm" href={LINKS.terms}>Terms of service</a>
              <a className="btn btn-ghost btn-sm" href={LINKS.refunds}>Refunds &amp; cancellation</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
