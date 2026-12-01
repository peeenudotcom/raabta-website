import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './theme-violet.css'

// Colours: violet by default; ?theme=green shows the old green (remembered for this tab)
{
  const q = new URLSearchParams(location.search).get('theme')
  if (q) sessionStorage.setItem('theme', q)
  const t = q ?? sessionStorage.getItem('theme') ?? 'violet'
  if (t && t !== 'green') document.documentElement.dataset.theme = t
}
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
