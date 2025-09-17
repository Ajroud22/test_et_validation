import { Navigate } from "react-router-dom"

import { useUserStore } from "@/store/user-store"
import { ROUTER_PATHS } from "@/config/constants/paths.constants"

interface AdminGuardProps {
  children: React.ReactNode
}

export default function AdminGuard({ children }: AdminGuardProps) {
  const { isLoggedIn, isAdmin, user } = useUserStore()

  // If not logged in, redirect to login
  if (!isLoggedIn || !user) {
    return <Navigate to={ROUTER_PATHS.AuthPaths.LoginPath} replace />
  }

  // If logged in but not admin, redirect to forbidden or home
  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="rounded-lg bg-white p-8 shadow-md">
          <h1 className="mb-4 text-2xl font-bold text-red-600">Access Denied</h1>
          <p className="mb-4 text-gray-700">
            You don't have permission to access the dashboard. Only administrators can access this area.
          </p>
          <p className="text-sm text-gray-500">
            Current role: {user.role}
          </p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}