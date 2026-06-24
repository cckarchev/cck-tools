import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import GreathelmCards from './tools/GreathelmCards'
import './index.css'

const rootEl = document.getElementById('root')
if (!rootEl) throw new Error('Missing #root element in greathelm.html')

createRoot(rootEl).render(
  <StrictMode>
    <GreathelmCards />
  </StrictMode>,
)
