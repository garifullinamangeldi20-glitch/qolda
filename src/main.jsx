import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import QoldaLanding from './QoldaLanding.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QoldaLanding />
  </StrictMode>,
)
