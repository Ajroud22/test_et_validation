import { useEffect } from "react"
import { useErrorBoundary, withErrorBoundary } from "react-use-error-boundary"
import { useLocation } from "react-router-dom"

import { Toaster } from "@/components/ui/toaster"

import HelmetTitle from "@/components/helmet-title"
import Navbar from "@/components/navbar/Navbar.tsx"
import { useUserStore } from "@/store/user-store"

// <-- import your Navbar component
import Router from "./routes/router"

function App() {
  const [error, resetError] = useErrorBoundary()
  const { initializeUser } = useUserStore()
  const location = useLocation()

  // Initialize user state on app load
  useEffect(() => {
    initializeUser()
  }, [])

  // Check if we're in dashboard routes or auth routes
  const isDashboardRoute = location.pathname.startsWith('/dashboard')
  const isAuthRoute = location.pathname.startsWith('/auth') || location.pathname === '/register'

  return (
    <>
      <HelmetTitle />
      <Toaster />
      {error ? (
        <div className="text-5xl text-white" onClick={resetError}>
          Error (click to reset)
        </div>
      ) : (
        <>
          {/* Only show navbar when NOT in dashboard and NOT in auth */}
          {!isDashboardRoute && !isAuthRoute && <Navbar />}
          <Router />
        </>
      )}
    </>
  )
}

const AppWithErrorBoundary = withErrorBoundary(App)

export default AppWithErrorBoundary
