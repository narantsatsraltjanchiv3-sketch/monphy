import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'katex/dist/katex.min.css'
import './index.css'
import './i18n'
import './lib/theme'
import './lib/install' // catch the install prompt early, before Settings opens
import App from './App.tsx'
import { CrashBoundary } from './components/CrashBoundary'
import { AuthProvider } from './auth/AuthContext'
import { GeminiProvider } from './gemini/GeminiProvider'
import { installTapFeedback } from './lib/tapFeedback'
import { startAutoUpdate } from './lib/autoUpdate'

installTapFeedback()

startAutoUpdate()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CrashBoundary>
      <AuthProvider>
        <GeminiProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </GeminiProvider>
      </AuthProvider>
    </CrashBoundary>
  </StrictMode>,
)
