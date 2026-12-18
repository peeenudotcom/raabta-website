import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { FinalCTA } from '../components/Chrome'
import Connect from '../components/Connect'
import { AiMock, BookingMock, CampaignMock, EcosystemMock, InboxMock } from '../components/Mocks'
import { useReveals } from '../lib/motion'
import { FEATURE_COUNT, GROUPS, PLAN_LABEL, THEMES, type PlanTag } from '../lib/features'
import { localise, useRegion } from '../lib/region'
import '../product.css'

type Filter = 'any' | PlanTag

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'any', label: 'Everything' },
  { id: 'all', label: 'In every plan' },
  { id: 'growth', label: 'Added in Growth' },
  { id: 'pro', label: 'Added in Pro' },
]

const TASKS = [
  {
    to: '#enquiries',
    k: 'Capture and follow up every enquiry',
    d: 'Every lead lands on a board with its full story, and the Today list shows who is waiting and what is due.',
  },
  {
    to: '#bookings',
    k: 'Appointment booking',
    d: 'Customers pick a time inside WhatsApp. Confirmations and reminders go out on their own.',
  },
  {
    to: '#campaigns',
    k: 'Send campaigns, cost shown first',
    d: 'Message everyone who said yes, or one group, and see the exact cost before you press send.',
  },
]

const CHANNELS: [string, boolean, boolean][] = [
  ['Inbox', true, true],
  ['AI assistant', true, true],
  ['Chatbot flows', true, true],
  ['Comment offers', false, true],
  ['Booking', true, false],
  ['Campaigns', true, false],
  ['Follow-ups', true, false],
]

const VISUALS: Record<string, ReactNode> = {
  inbox: <InboxMock />,
  ai: <AiMock />,
  campaigns: <CampaignMock />,
  bookings: <BookingMock />,
  automations: <EcosystemMock />,
}

// Items shown per group before "Show all"
const PREVIEW = 6

export default function Product() {
  const ref = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('any')
  const [theme, setTheme] = useState(THEMES[0].id)
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set())
  const toggleGroup = (id: string) => {
    const closing = expanded.has(id)
    setExpanded((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
    // After collapsing a long list, bring its heading back into view
    if (closing) {
      requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' })
      })
    }
  }
  useReveals(ref)

  const q = query.trim().toLowerCase()
  const region = useRegion()
  const groups = useMemo(
    () =>
      GROUPS.map((g) => ({
        ...g,
        summary: localise(g.summary, region),
        items: g.items.map((f) => ({ ...f, t: localise(f.t, region), d: localise(f.d, region) })).filter((f) => {
          const plan = f.plan ?? g.plan ?? 'all'
          if (filter !== 'any' && plan !== filter) return false
          if (!q) return true
          return `${f.t} ${f.d} ${g.title}`.toLowerCase().includes(q)
        }),
      })).filter((g) => g.items.length > 0),
    [q, filter, region],
  )
  const shown = groups.reduce((n, g) => n + g.items.length, 0)
  const narrowed = q !== '' || filter !== 'any'

  // Highlight the theme in view
  useEffect(() => {
    const els = THEMES.map((t) => document.getElementById(`theme-${t.id}`)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setTheme(vis[0].target.id.replace('theme-', '') as typeof theme)
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [groups])

  return (
    <div ref={ref} className="prod">
      <header className="page-hero prod-hero">
        <div className="wrap">
          <span className="eyebrow" data-reveal>
            <span className="dot" /> Product
          </span>
          <h1 data-reveal data-delay="0.05">
            Every feature, <span className="voice">in one place.</span>
          </h1>
          <p className="lede" data-reveal data-delay="0.1">
            Start with the three jobs most businesses hire Raabta for. The full list of {FEATURE_COUNT} features is below.
          </p>

          <ul className="prod-tasks" data-reveal data-delay="0.12">
            {TASKS.map((t, i) => (
              <li key={t.to}>
                <a href={t.to}>
                  <span className="n">0{i + 1}</span>
                  <b>{t.k}</b>
                  <span className="d">{t.d}</span>
                  <span className="go">
                    See how <span className="arrow">→</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="prod-tools" data-reveal data-delay="0.15">
            <label className="prod-search">
              <span className="sr-only">Search features</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                placeholder="Search: booking, Hindi, STOP, Instagram…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <div className="prod-filter" role="group" aria-label="Filter by plan">
              {FILTERS.map((f) => (
                <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <p className="prod-count" aria-live="polite">
            {narrowed ? (
              <>
                Showing <b>{shown}</b> of {FEATURE_COUNT}
                <button type="button" onClick={() => (setQuery(''), setFilter('any'))}>
                  Clear
                </button>
              </>
            ) : (
              <>Prices for each plan are on the pricing page.</>
            )}
          </p>
        </div>
        <div className="ghost-word" aria-hidden data-speed="-0.15">
          Raabta
        </div>
      </header>

      {!narrowed && (
        <nav className="prod-themes" aria-label="Feature themes">
          <div className="wrap">
            {THEMES.map((t) => (
              <a key={t.id} href={`#theme-${t.id}`} aria-current={theme === t.id ? 'true' : undefined}>
                {t.label}
              </a>
            ))}
          </div>
        </nav>
      )}

      <div className="wrap prod-body">
        {shown === 0 && (
          <div className="prod-empty">
            <p>Nothing matches “{query}”.</p>
            <button type="button" className="btn btn-ghost" onClick={() => (setQuery(''), setFilter('any'))}>
              Show every feature
            </button>
          </div>
        )}

        {THEMES.map((t) => {
          const tg = groups.filter((g) => g.theme === t.id)
          if (!tg.length) return null
          return (
            <section key={t.id} id={`theme-${t.id}`} className="prod-theme" aria-labelledby={`th-${t.id}`}>
              {t.id === 'run' && <span id="more" className="prod-alias" />}
              {!narrowed && (
                <div className="prod-theme-head">
                  <h2 id={`th-${t.id}`}>{t.label}</h2>
                  <p>{t.line}</p>
                </div>
              )}
              {narrowed && (
                <h2 id={`th-${t.id}`} className="sr-only">
                  {t.label}
                </h2>
              )}

              {tg.map((g) => {
                const vis = !narrowed && VISUALS[g.id]
                const open = narrowed || expanded.has(g.id)
                const items = open ? g.items : g.items.slice(0, PREVIEW)
                const hidden = g.items.length - PREVIEW
                return (
                  <article key={g.id} id={g.id} className={`prod-group${vis ? ' has-vis' : ''}`} aria-labelledby={`g-${g.id}`}>
                    <div className="prod-group-head">
                      <h3 id={`g-${g.id}`}>{g.title}</h3>
                      {g.plan && <span className="chip lime">{PLAN_LABEL[g.plan]}</span>}
                      <p>{g.summary}</p>
                      {vis && <div className="prod-vis">{vis}</div>}
                    </div>
                    <div className="prod-list">
                    <ul className={`prod-grid${open ? '' : ' collapsed'}`} key={`${q}-${filter}`} id={`items-${g.id}`}>
                      {items.map((f) => {
                        const plan = f.plan && f.plan !== g.plan ? f.plan : null
                        return (
                          <li key={f.t}>
                            <details open={narrowed || undefined}>
                              <summary>
                                <span className="t">{f.t}</span>
                                {plan && <span className="pl">{PLAN_LABEL[plan]}</span>}
                                <span className="plus" aria-hidden />
                              </summary>
                              <p>{f.d}</p>
                            </details>
                          </li>
                        )
                      })}
                    </ul>
                    {!narrowed && hidden > 0 && (
                      <button
                        type="button"
                        className="prod-more"
                        aria-expanded={open}
                        aria-controls={`items-${g.id}`}
                        onClick={() => toggleGroup(g.id)}
                      >
                        {open ? 'Show fewer' : `Show all ${g.items.length} features`}
                        <span aria-hidden>{open ? '↑' : '↓'}</span>
                      </button>
                    )}
                    </div>
                  </article>
                )
              })}
            </section>
          )
        })}

        <section className="prod-channels" aria-labelledby="channels-title">
          <h2 id="channels-title">WhatsApp and Instagram</h2>
          <p>What works on each channel. Instagram is on Growth and Pro.</p>
          <table className="matrix">
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">WhatsApp</th>
                <th scope="col">Instagram</th>
              </tr>
            </thead>
            <tbody>
              {CHANNELS.map(([f, wa, ig]) => (
                <tr key={f}>
                  <th scope="row">{f}</th>
                  {[wa, ig].map((v, i) => (
                    <td key={i}>
                      {v ? (
                        <span className="yes" aria-label="Yes">✓</span>
                      ) : (
                        <span className="no" aria-label="No">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <p className="prod-foot">
          Not on this list: the internal tools the Raabta team uses, and features still being built. Ask the team
          about anything you need.
        </p>
      </div>

      <Connect />

      <FinalCTA
        title={
          <>
            See it on <span className="voice">your own</span> number.
          </>
        }
      />
    </div>
  )
}
