import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// THREE.Clock was deprecated in three r170+ but R3F still uses it internally.
// Suppress until R3F ships the Timer migration.
const _warn = console.warn.bind(console)
console.warn = (...args) => {
  if (typeof args[0] !== 'string') { _warn(...args); return }
  if (args[0].startsWith('THREE.Clock')) return
  if (args[0].startsWith('THREE.WebGLShadowMap: PCFSoftShadowMap')) return
  _warn(...args)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
