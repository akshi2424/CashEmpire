import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ProductTourProvider } from './contexts/ProductTourProvider'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProductTourProvider>
      <App />
    </ProductTourProvider>
  </StrictMode>,
)
