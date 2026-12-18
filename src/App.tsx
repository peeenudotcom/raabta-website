import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { Footer, Nav, ScrollReset } from './components/Chrome'
import Home from './pages/Home'
import Product from './pages/Product'
import Solutions from './pages/Solutions'
import Pricing from './pages/Pricing'
import About from './pages/About'
import SEO from './seo.json'
import { RegionProvider, regionFromPath, usePath } from './lib/region'
import { SiteAnalytics } from './components/Cta'

type PageMeta = { title: string; description: string }
const PAGES = SEO.pages as Record<string, PageMeta>

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = value
}

/** Keeps title, description, canonical and social tags right as people move between pages. */
function Titles() {
  const { pathname } = useLocation()
  useEffect(() => {
    const page = PAGES[pathname]
    document.documentElement.lang = regionFromPath(pathname).lang
    document.title = page?.title ?? 'Page not found · Raabta'
    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (!page) {
      if (!robots) {
        robots = document.createElement('meta')
        robots.name = 'robots'
        document.head.appendChild(robots)
      }
      robots.content = 'noindex'
      return
    }
    robots?.remove()
    const url = SEO.site + (pathname === '/' ? '/' : pathname)
    setMeta('name', 'description', page.description)
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:description', page.description)
    setMeta('property', 'og:url', url)
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = url
  }, [pathname])
  return null
}

function NotFound() {
  const p = usePath()
  return (
    <section className="notfound">
      <div className="wrap">
        <h1>Lost the thread.</h1>
        <p className="lede" style={{ margin: '0 auto 28px' }}>
          This page doesn't exist. Let's get you back to the conversation.
        </p>
        <Link className="btn" to={p('/')}>
          Back to home
        </Link>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <RegionProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollReset />
      <Titles />
      <Nav />
      <main id="main">
        <Routes>
          {['', '/au'].map((prefix) => (
            <Route key={prefix || 'in'} path={prefix || '/'}>
              <Route index element={<Home />} />
              <Route path="product" element={<Product />} />
              <Route path="solutions" element={<Solutions />} />
              <Route path="pricing" element={<Pricing />} />
              <Route path="about" element={<About />} />
            </Route>
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <SiteAnalytics />
      </RegionProvider>
    </BrowserRouter>
  )
}
