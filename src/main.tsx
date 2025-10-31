/* eslint-disable react-refresh/only-export-components -- entry point bootstraps the app without exporting components */
import React, { Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { LanguageProvider } from './contexts/LanguageContext'
import ErrorBoundary from './components/ErrorBoundary'
import LoadingSpinner from './components/LoadingSpinner'
import reportWebVitals from './lib/reportWebVitals'

const App = lazy(() => import('./App'))

reportWebVitals()

const container = document.getElementById('root')
if (!container) throw new Error('Failed to find the root element')

const root = createRoot(container)

root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <Suspense fallback={<LoadingSpinner />}>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </Suspense>
    </ErrorBoundary>
  </React.StrictMode>
)
