import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './components/Clock.css'
import './index.css'

// Console messages (no console.clear: it wipes real errors during debugging)
console.log(
  '%cBUILT BY MUHAMMAD SOHAIB SARWAR',
  'color: #ff4b52; font-size: 20px; font-weight: bold; font-family: sans-serif;'
)
console.log(
  '%cStealing code is not cool! If you wanna learn, reach out from the contact section.',
  'color: #aaa; font-size: 14px; font-family: sans-serif;'
)
console.log(
  '%c\u2192 https://www.linkedin.com/in/muhammadsohaibsarwar/',
  'color: #ff4b52; font-size: 12px; font-family: sans-serif;'
)

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Production HTML is pre-rendered, so React only attaches to it; `npm run dev` starts empty
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
