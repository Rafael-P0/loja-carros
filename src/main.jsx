import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Navegaco from './routes'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navegaco/>
  </StrictMode>,
)
