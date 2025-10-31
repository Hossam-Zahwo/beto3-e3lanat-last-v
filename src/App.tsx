import React, { Suspense, lazy, useTransition } from 'react'
import { useLanguage } from './contexts/LanguageContext';
import { Toaster } from "@/components/ui/toaster"
import { Toaster as Sonner } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { HashRouter, Routes, Route } from "react-router-dom"
import { AuthProvider } from './contexts/AuthContext'
import CursorTrail from "./components/CursorTrail"


// LanguageProvider is provided at the root (main.tsx)

// Lazy load pages for better performance
const Index = lazy(() => import("./pages/Index"))
const NotFound = lazy(() => import("./pages/NotFound"))
const Login = lazy(() => import("./pages/Login"))
const Tickets = lazy(() => import("./pages/Tickets"))
const TicketDetail = lazy(() => import("./pages/TicketDetail"))

// Optimized Query Client with better caching
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
})

// Loading component for routes
const RouteLoading = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
    <div className="text-center">
      <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
      <p className="text-gray-600">جاري تحميل الصفحة...</p>
    </div>
  </div>
)

const App = () => {
  const [isPending, startTransition] = useTransition()
  const { dir } = useLanguage();

  // Preload critical routes
  React.useEffect(() => {
    const preloadRoutes = () => {
      startTransition(() => {
        import("./pages/Index")
        import("./pages/NotFound")
      })
    }
    const timer = setTimeout(preloadRoutes, 1000)
    return () => clearTimeout(timer)
  }, [startTransition])

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <CursorTrail />
        {isPending && (
          <div className="fixed top-0 left-0 right-0 h-1 bg-blue-600 z-50">
            <div className="h-full bg-gradient-to-r from-blue-600 to-purple-600 animate-pulse"></div>
          </div>
        )}
        <div dir={dir}>
          <AuthProvider>
          <HashRouter>
          
            <Suspense fallback={<RouteLoading />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/login" element={<Login />} />
                <Route path="/tickets" element={<Tickets />} />
                <Route path="/tickets/:id" element={<TicketDetail />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
        
          </HashRouter>
          </AuthProvider>
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  )
}

export default App
