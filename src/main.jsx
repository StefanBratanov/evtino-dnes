import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

// The site used to be called Кошничка: keep what was saved under the old name.
try {
  for (const name of ['chainsOn', 'list', 'textSize']) {
    const saved = localStorage.getItem(`koshnichka.${name}`)
    if (saved != null && localStorage.getItem(`evtino-dnes.${name}`) == null) {
      localStorage.setItem(`evtino-dnes.${name}`, saved)
    }
    localStorage.removeItem(`koshnichka.${name}`)
  }
} catch {
  // No storage, nothing to keep.
}

// Prices load after the page, so a scroll position restored on refresh would land in the
// middle of content that then moves. Pages start at the top instead.
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}
window.scrollTo(0, 0)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
