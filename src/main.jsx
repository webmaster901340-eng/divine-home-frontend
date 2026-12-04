import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css' // यह लाइन होना बहुत ज़रूरी है!
import { initAnalytics } from './utils/analytics'

initAnalytics()

// Installable app + offline support (public/sw.js). Production only, never for the admin panel.
if ('serviceWorker' in navigator && import.meta.env.PROD && !location.pathname.startsWith('/admin')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {})
  })
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
