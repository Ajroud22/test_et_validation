import { Navigate } from "react-router-dom"

import { useUserStore } from "@/store/user-store"
import { ROUTER_PATHS } from "@/config/constants/paths.constants"

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isLoggedIn } = useUserStore()

  if (!isLoggedIn) {
    return <Navigate to={ROUTER_PATHS.AuthPaths.LoginPath} replace />
  }

  return <>{children}</>
}
