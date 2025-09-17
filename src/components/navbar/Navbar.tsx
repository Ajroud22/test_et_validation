import { Link, useNavigate } from "react-router-dom"
import { LogOut, FileText, FileOutput, Plus, Crown } from "lucide-react"
import { useTranslation } from "react-i18next"

import { useUserStore } from "@/store/user-store"
import useLogout from "@/features/auth/api/use-logout"
import { ROUTER_PATHS } from "@/config/constants/paths.constants"

export default function Navbar() {
  const { isAdmin, user, clearUser } = useUserStore()
  const navigate = useNavigate()
  const logout = useLogout()
  const { t } = useTranslation()

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => {
        clearUser()
        navigate(ROUTER_PATHS.AuthPaths.LoginPath)
      },
      onError: () => {
        // Even if logout fails on server, clear local state
        clearUser()
        navigate(ROUTER_PATHS.AuthPaths.LoginPath)
      }
    })
  }

  return (
    <nav className="sticky top-0 z-10 flex h-[70px] items-center justify-between bg-app-primary-main text-white shadow-lg">
      {/* Left side - Logo/Brand */}
      <div className="flex items-center px-6">
        <img
          src="/images/app-logo.png"
          alt="App Logo"
          className="h-[30px] cursor-pointer object-fill"
          onClick={() => navigate("/")}
        />
      </div>
      
      {/* Right side - Navigation and user info */}
      <div className="flex items-center gap-x-6 px-6">
        {/* Navigation Items */}
        <div className="hidden md:flex items-center gap-x-6">
          {/* Dashboard link - only visible to admin users */}
          {isAdmin && (
            <Link 
              to="/dashboard" 
              className="flex items-center gap-2 text-yellow-300 hover:text-yellow-200 transition-colors font-medium"
            >
              <Crown size={16} />
              Tableau de Bord
            </Link>
          )}

          {/* User-accessible navigation items */}
          <Link 
            to="/my-documents" 
            className="flex items-center gap-2 text-white hover:text-gray-200 transition-colors"
          >
            <FileText size={16} />
            Mes Documents
          </Link>
          
          <Link 
            to="/my-generated-documents" 
            className="flex items-center gap-2 text-white hover:text-gray-200 transition-colors"
          >
            <FileOutput size={16} />
            Mes Documents Générés
          </Link>
          
                    {/* Create Document - only visible if user can create */}
          {user?.canCreate && (
            <Link 
              to="/documents/create" 
              className="flex items-center gap-2 text-white hover:text-gray-200 transition-colors font-medium"
            >
              <Plus size={16} />
              Créer un Document
            </Link>
          )}
        </div>

        {/* Mobile Navigation Dropdown */}
        <div className="md:hidden">
          <div className="relative group">
            <button className="flex items-center gap-2 text-white hover:text-gray-200 transition-colors">
              <FileText size={16} />
              Menu
            </button>
            
            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="py-1">
                {isAdmin && (
                  <Link 
                    to="/dashboard" 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                  >
                    <Crown size={16} className="text-yellow-500" />
                    Tableau de Bord
                  </Link>
                )}
                
                <Link 
                  to="/my-documents" 
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                >
                  <FileText size={16} />
                  Mes Documents
                </Link>
                
                <Link 
                  to="/my-generated-documents" 
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                >
                  <FileOutput size={16} />
                  Mes Documents Générés
                </Link>
                
                {user?.canCreate && (
                  <Link 
                    to="/documents/create" 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 font-medium flex items-center gap-2"
                  >
                    <Plus size={16} />
                    Créer un Document
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* User info and logout */}
        {user && (
          <div className="flex items-center gap-x-4 border-l border-app-primary-light pl-4">
            <div className="hidden sm:flex flex-col">
              <span className="text-sm font-medium text-white">
                {user.username}
              </span>
              <span className="text-xs text-gray-300">
                {user.role}
              </span>
            </div>
            
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-300 hover:text-red-200 transition-colors p-2 rounded-md hover:bg-app-primary-light/20"
              title={t("common.logout")}
            >
              <LogOut size={16} />
              <span className="hidden sm:inline text-sm">Logout</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
