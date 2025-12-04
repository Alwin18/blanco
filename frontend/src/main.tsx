import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className='m-0 p-0 bg-[#f9fafb] min-h-screen '>
      <App />
    </div>
  </StrictMode>,
)
