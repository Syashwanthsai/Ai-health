import React from 'react'
import { createRoot } from 'react-dom/client'
import { FeedProvider } from './contexts/FeedContext'
import App from './App'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <FeedProvider>
      <App />
    </FeedProvider>
  </React.StrictMode>
)