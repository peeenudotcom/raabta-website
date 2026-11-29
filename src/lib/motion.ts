import { useEffect, useLayoutEffect, useState, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

const RM = '(prefers-reduced-motion: reduce)'

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia(RM).matches
}

/** Reactive media query. */
export function useMedia(query: string, initial = false) {
  const [match, setMatch] = useState(() =>
    typeof window === 'undefined' ? initial : window.matchMedia(query).matches,
  )
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

export const useReducedMotion = () => useMedia(RM)

/** Run GSAP setup scoped to a ref; everything is reverted on unmount or dep change. */
export function useGsap(
  scope: RefObject<HTMLElement | null>,
  setup: (ctx: gsap.Context) => void | (() => void),
  deps: unknown[] = [],
) {
  useLayoutEffect(() => {
    if (!scope.current) return
    const ctx = gsap.context((self) => setup(self), scope)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/**
 * Light-touch scroll reveals for any element with [data-reveal] inside scope.
 * Content is visible by default (CSS); motion only enhances it.
 */
export function useReveals(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGsap(
    scope,
    () => {
      if (prefersReducedMotion()) return
      const els = gsap.utils.toArray<HTMLElement>('[data-reveal]')
      els.forEach((el) => {
        const kind = el.dataset.reveal
        const from: gsap.TweenVars =
          kind === 'fade'
            ? { opacity: 0 }
            : kind === 'scale'
              ? { opacity: 0, scale: 0.94, y: 30 }
              : kind === 'left'
                ? { opacity: 0, x: -40 }
                : { opacity: 0, y: 46 }
        gsap.from(el, {
          ...from,
          duration: 1.1,
          ease: 'expo.out',
          delay: Number(el.dataset.delay || 0),
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })
      // Parallax helper: [data-speed="-0.2"]
      gsap.utils.toArray<HTMLElement>('[data-speed]').forEach((el) => {
        const s = Number(el.dataset.speed)
        gsap.to(el, {
          yPercent: s * 100,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    },
    deps,
  )
}
