import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import './App.css'
import './index.css'
import { ProductStateProvider } from './lib/product/state'
import { AppRoutes } from './pages/AppRoutes'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ProductStateProvider>
        <AppRoutes />
      </ProductStateProvider>
    </BrowserRouter>
  </StrictMode>,
)
