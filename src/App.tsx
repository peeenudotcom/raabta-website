import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { Footer, Nav, ScrollReset } from './components/Chrome'
import Home from './pages/Home'
import Product from './pages/Product'
import Solutions from './pages/Solutions'
import Pricing from './pages/Pricing'
import About from './pages/About'

const TITLES: Record<string, string> = {
  '/': 'Raabta — WhatsApp campaigns, team inbox and bookings, the official way',
  '/product': 'Product · Raabta',
  '/solutions': 'Solutions · Raabta',
  '/pricing': 'Pricing · Raabta',
  '/about': 'About & contact · Raabta',
}

function Titles() {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = TITLES[pathname] ?? 'Page not found · Raabta'
  }, [pathname])
  return null
}

function NotFound() {
  return (
    <section className="notfound">
      <div className="wrap">
        <h1>Lost the thread.</h1>
        <p className="lede" style={{ margin: '0 auto 28px' }}>
          This page doesn't exist. Let's get you back to the conversation.
        </p>
        <Link className="btn" to="/">
          Back to home
        </Link>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollReset />
      <Titles />
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
