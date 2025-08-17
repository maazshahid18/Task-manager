// src/main.tsx

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

async function enableMocking() {
  // Use import.meta.env.DEV for Vite projects
  if (!import.meta.env.DEV) {
    return
  }
 
  const { worker } = await import('./mocks/browser')
 
  // Start the worker.
  // The 'onUnhandledRequest' option is useful for debugging.
  // It will print a warning for any request that isn't handled by your mocks.
  return worker.start({
    onUnhandledRequest: 'warn',
  })
}

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
})
