import { useLocation } from 'react-router-dom'
import { Analytics, track } from '@vercel/analytics/react'
import { useRegion } from '../lib/region'

/**
 * Calls to action that follow the region: "Start free trial" on the India site,
 * "Book a call" while Australia is in pilot mode. Clicks are counted in Vercel Analytics.
 */
type Props = { className?: string; label?: string; arrow?: boolean; where: string }

export function PrimaryCta({ className = 'btn btn-lime', label, arrow = true, where }: Props) {
  const r = useRegion()
  return (
    <a
      className={className}
      href={r.cta.primaryHref}
      onClick={() => track('cta', { kind: 'primary', region: r.id, where })}
    >
      {label ?? r.cta.primary}
      {arrow && (
        <>
          {' '}
          <span className="arrow">→</span>
        </>
      )}
    </a>
  )
}

export function SecondaryCta({ className = 'btn btn-ghost', label, arrow = false, where }: Props) {
  const r = useRegion()
  return (
    <a
      className={className}
      href={r.cta.secondaryHref}
      onClick={() => track('cta', { kind: 'secondary', region: r.id, where })}
    >
      {label ?? r.cta.secondary}
      {arrow && (
        <>
          {' '}
          <span className="arrow">→</span>
        </>
      )}
    </a>
  )
}

/** Page views for Vercel Web Analytics, reported per route as people move around the app. */
export function SiteAnalytics() {
  const { pathname } = useLocation()
  return <Analytics path={pathname} route={pathname} />
}
