import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { LINKS, demoChatLink } from '../lib/site'
import { IN, AU, pathIn, rememberRegion, usePath, useRegion } from '../lib/region'
import { PrimaryCta, SecondaryCta } from './Cta'

const PAGES = [
  { to: '/product', label: 'Product' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
]

export function Logo({ tone = 'ink', height }: { tone?: 'ink' | 'ivory'; height?: number }) {
  // Real Raabta wordmark from raabta.tarahutaibuilds.com (PNG). Replace with an SVG master when available.
  return (
    <img
      src={tone === 'ink' ? '/brand/raabta-logo-ink.png' : '/brand/raabta-logo-ivory.png'}
      alt="Raabta"
      width={480}
      height={188}
      style={height ? { height } : undefined}
    />
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  const btnRef = useRef<HTMLButtonElement>(null)
  const p = usePath()
  const r = useRegion()

  useEffect(() => setOpen(false), [loc.pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btnRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="nav">
      <nav className="nav-bar" aria-label="Main">
        <Link to={p('/')} className="nav-logo" aria-label="Raabta home">
          <Logo />
        </Link>
        <ul className="nav-links">
          {PAGES.map((pg) => (
            <li key={pg.to}>
              <NavLink to={p(pg.to)}>{pg.label}</NavLink>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <a className="nav-signin" href={LINKS.signin}>
            Sign in
          </a>
          {!r.pilot && (
            <a className="nav-signin nav-demo" href={LINKS.demo}>
              Book a walkthrough
            </a>
          )}
          <PrimaryCta className="btn btn-lime btn-sm nav-trial" arrow={false} where="nav" />
          <button
            ref={btnRef}
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-sheet"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
          </button>
        </div>
      </nav>
      <div id="nav-sheet" className="nav-sheet" hidden={!open}>
        <ul>
          <li>
            <NavLink to={p('/')} end>
              Home <span aria-hidden>→</span>
            </NavLink>
          </li>
          {PAGES.map((pg) => (
            <li key={pg.to}>
              <NavLink to={p(pg.to)}>
                {pg.label} <span aria-hidden>→</span>
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="sheet-actions">
          <a className="btn btn-ghost" href={LINKS.signin}>
            Sign in
          </a>
          {!r.pilot && (
            <a className="btn btn-ghost" href={LINKS.demo}>
              Book a walkthrough
            </a>
          )}
          <PrimaryCta className="btn btn-lime" arrow={false} label={r.pilot ? undefined : 'Free trial'} where="nav-sheet" />
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  const p = usePath()
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo tone="ivory" />
            <p>
              Raabta is built and operated in India by Sukhija Techno Aid, trading as TARAHUT. WhatsApp
              campaigns, a shared team inbox and bookings on the official WhatsApp Business API.
            </p>
          </div>
          <div>
            <h3>Raabta</h3>
            <ul>
              <li><Link to={p('/product')}>Product</Link></li>
              <li><Link to={p('/solutions')}>Solutions</Link></li>
              <li><Link to={p('/pricing')}>Pricing</Link></li>
              <li><Link to={p('/about')}>About</Link></li>
            </ul>
          </div>
          <div>
            <h3>Account</h3>
            <ul>
              <li><PrimaryCta className="" arrow={false} where="footer" /></li>
              <li><a href={LINKS.signin}>Sign in</a></li>
              <li><a href={LINKS.contact}>Contact</a></li>
            </ul>
          </div>
          <div>
            <h3>Legal</h3>
            <ul>
              <li><a href={LINKS.privacy}>Privacy</a></li>
              <li><a href={LINKS.terms}>Terms</a></li>
              <li><a href={LINKS.refunds}>Refunds &amp; cancellation</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-word" aria-hidden>
          राब्ता
        </div>
        <div className="footer-legal">
          <span>© {new Date().getFullYear()} Sukhija Techno Aid (trading as TARAHUT), India.</span>
          <span>WhatsApp is a trademark of WhatsApp LLC. Product screens on this site are illustrative.</span>
        </div>
        <RegionSwitch />
      </div>
    </footer>
  )
}

/** India ↔ Australia. Remembers the choice so the geo redirect won't override it. */
function RegionSwitch() {
  const r = useRegion()
  const { pathname, hash } = useLocation()
  return (
    <nav className="region-switch" aria-label="Choose your country">
      <span>Region:</span>
      {[IN, AU].map((x) => (
        <Link
          key={x.id}
          to={pathIn(pathname, x) + hash}
          aria-current={x.id === r.id ? 'true' : undefined}
          hrefLang={x.lang}
          onClick={() => rememberRegion(x.id)}
        >
          {x.id === 'in' ? '🇮🇳' : '🇦🇺'} {x.name}
        </Link>
      ))}
    </nav>
  )
}

export function ScrollReset() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export function FinalCTA({
  title = (
    <>
      Say hello. <span className="voice">Then keep</span> the conversation going.
    </>
  ),
}: {
  title?: React.ReactNode
}) {
  const r = useRegion()
  return (
    <section className="final" aria-labelledby="final-title">
      <div className="final-bubbles" aria-hidden>
        <span style={{ left: '6%', top: '18%' }} data-speed="-0.4">Is Saturday free?</span>
        <span style={{ right: '8%', top: '24%' }} data-speed="-0.7">Booked for 11:00 ✓</span>
        <span style={{ left: '12%', bottom: '18%' }} data-speed="-0.25">Thank you, see you soon!</span>
        <span style={{ right: '12%', bottom: '14%' }} data-speed="-0.55">Reminder: tomorrow at 4:30</span>
      </div>
      <div className="wrap">
        <span className="eyebrow">
          <span className="dot" /> A simple next step
        </span>
        <h2 id="final-title" data-reveal>
          {title}
        </h2>
        <p className="lede" data-reveal data-delay="0.1">
          {r.cta.note}
        </p>
        <div className="hero-ctas" data-reveal data-delay="0.2">
          <PrimaryCta label={r.pilot ? undefined : 'Start your free trial'} where="final" />
          <SecondaryCta where="final" />
        </div>
        <DemoChat />
      </div>
    </section>
  )
}

export function DemoChat() {
  if (!demoChatLink) return null
  return (
    <p className="demo-chat">
      or{' '}
      <a className="text-link" href={demoChatLink} target="_blank" rel="noopener noreferrer">
        chat with us on WhatsApp
      </a>
    </p>
  )
}
