import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

/* Liquid-glass refraction (SVG backdrop-filter) is only rendered correctly by
   Chromium. Enable it there on mouse devices; everyone else gets frosted glass. */
try {
  const chromium = navigator.userAgentData?.brands?.some((b) => /Chromium/i.test(b.brand))
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
  const calm = !matchMedia('(prefers-reduced-motion: reduce)').matches
  if (chromium && fine && calm) document.documentElement.classList.add('lg-refract')
} catch { /* noop */ }

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
