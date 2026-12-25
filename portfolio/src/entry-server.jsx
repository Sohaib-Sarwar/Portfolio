import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

/* Used at build time only: turns the page into HTML (see scripts/prerender.mjs) */
export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
