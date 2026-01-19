import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import CounterApp from './Components/App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CounterApp />
  </StrictMode>,
)
