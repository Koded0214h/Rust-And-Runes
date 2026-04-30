import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Desert from './desert_secene/Desert'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Desert />
  </StrictMode>,
)
