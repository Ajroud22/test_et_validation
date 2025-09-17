import { LogOut, User as UserIcon } from "lucide-react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"

import { APP_CONFIG } from "@/config/constants/app.constants"
import { ROUTER_PATHS } from "@/config/constants/paths.constants"

import { useUserStore } from "@/store/user-store"
import useLogout from "@/features/auth/api/use-logout"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import ProfileAvatar from "@/components/profile-avatar"
import Typography from "@/components/typography"

export default function UserMenu() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { user, clearUser } = useUserStore()
  const logout = useLogout()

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
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <div className="flex h-[var(--top-bar-height)] w-auto cursor-pointer items-center gap-x-4 px-2 hover:bg-app-primary-light/50">
          <ProfileAvatar
            alt={user?.username || APP_CONFIG.EmptyString}
            fallback="NP"
            src={""}
          />
          <Typography variant="h5" className="hidden text-white md:block">
            {user?.username || "Nom Prénom"}
          </Typography>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-40">
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <UserIcon />
            <Typography variant="h5" className="text-app-primary-dark">
              {t("common.profile")}
            </Typography>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut />
          <Typography variant="h5" className="text-app-primary-dark">
            {t("common.logout")}
          </Typography>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
