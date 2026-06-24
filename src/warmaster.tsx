import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import WarmasterMap from './tools/WarmasterMap'
import './index.css'

const rootEl = document.getElementById('root')
if (!rootEl) throw new Error('Missing #root element in warmaster.html')

createRoot(rootEl).render(
  <StrictMode>
    <WarmasterMap />
  </StrictMode>,
)
