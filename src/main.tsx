import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Contextapp from './context/Context.tsx'
import { Toaster } from './components/ui/toaster.tsx'

let query=new QueryClient()


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    
    <BrowserRouter>

    <QueryClientProvider client={query}>

      <Contextapp>

        <App />
        <Toaster />

      </Contextapp>
    

    </QueryClientProvider>
    
    </BrowserRouter>
    
  </StrictMode>,
)
