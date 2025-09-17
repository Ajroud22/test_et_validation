import { useEffect, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { ChevronDown, FileText, FileOutput, LogOut, Plus } from "lucide-react"

import { useUserStore } from "@/store/user-store"
import useLogout from "@/features/auth/api/use-logout"
import { ROUTER_PATHS } from "@/config/constants/paths.constants"

interface DashboardNavigationMenuProps {
  isMobile?: boolean
}

export default function DashboardNavigationMenu({ isMobile = false }: DashboardNavigationMenuProps) {
  const { user, clearUser } = useUserStore()
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const logout = useLogout()

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => {
        clearUser()
        navigate(ROUTER_PATHS.AuthPaths.LoginPath)
      },
      onError: () => {
        clearUser()
        navigate(ROUTER_PATHS.AuthPaths.LoginPath)
      }
    })
    setIsDropdownOpen(false)
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isDropdownOpen])

  if (!user) return null

  // Desktop version
  if (!isMobile) {
    return (
      <nav className="flex items-center space-x-6">
        {/* My Documents - always visible for logged in users */}
        <Link 
          to="/my-documents" 
          className="text-white hover:text-gray-200 transition-colors flex items-center gap-2"
        >
          <FileText size={16} />
          Mes Documents
        </Link>

        {/* Generated Documents - always visible for logged in users */}
        <Link 
          to="/my-generated-documents" 
          className="text-white hover:text-gray-200 transition-colors flex items-center gap-2"
        >
          <FileOutput size={16} />
          Mes Documents Générés
        </Link>

        {/* Create Document - only visible if user can create */}
        {user.canCreate && (
          <Link 
            to="/documents/create" 
            className="text-white hover:text-gray-200 transition-colors font-medium flex items-center gap-2"
          >
            <Plus size={16} />
            Créer un Document
          </Link>
        )}
      </nav>
    )
  }

  // Mobile version - dropdown menu
  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="text-white hover:text-gray-200 transition-colors flex items-center gap-2"
      >
        <FileText size={16} />
        Documents
        <ChevronDown size={14} className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
      </button>

      {isDropdownOpen && (
        <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-md shadow-lg z-50">
          <div className="py-1">
                        <Link 
              to="/my-documents" 
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 flex items-center gap-2"
              onClick={() => setIsDropdownOpen(false)}
            >
              <FileText size={16} />
              Mes Documents
            </Link>

            <Link 
              to="/my-generated-documents" 
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 flex items-center gap-2"
              onClick={() => setIsDropdownOpen(false)}
            >
              <FileOutput size={16} />
              Mes Documents Générés
            </Link>

            {user.canCreate && (
              <Link 
                to="/documents/create" 
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 font-medium flex items-center gap-2"
                onClick={() => setIsDropdownOpen(false)}
              >
                <Plus size={16} />
                Créer un Document
              </Link>
            )}
             
             {/* Logout option in mobile dropdown */}
             <div className="border-t border-gray-200 mt-1 pt-1">
                               <button
                  onClick={handleLogout}
                  className="w-full text-left block px-4 py-2 text-red-600 hover:bg-red-50 flex items-center gap-2"
                >
                  <LogOut size={16} />
                  Déconnexion
                </button>
             </div>
           </div>
         </div>
       )}
    </div>
  )
}