import { create } from "zustand"

import { User } from "@/types/models/user"
import { LocalStorageKeysEnum } from "@/config/enums/local-storage.enum"
import { getPersistedData } from "@/helpers/local-storage.helpers"
import { hasAdminAccess } from "@/config/constants/roles.constants"

type UserStore = {
  user: User | null
  isLoggedIn: boolean
  isAdmin: boolean
  setUser: (user: User | null) => void
  clearUser: () => void
  initializeUser: () => void
}

export const useUserStore = create<UserStore>((set, get) => ({
  user: null,
  isLoggedIn: false,
  isAdmin: false,

  setUser: (user: User | null) => {
    set({
      user,
      isLoggedIn: !!user,
      isAdmin: user ? hasAdminAccess(user.role) : false,
    })
  },

  clearUser: () => {
    set({
      user: null,
      isLoggedIn: false,
      isAdmin: false,
    })
    localStorage.removeItem(LocalStorageKeysEnum.User)
    localStorage.removeItem("token")
  },

  initializeUser: () => {
    const user = getPersistedData<User>(LocalStorageKeysEnum.User, true)
    const token = localStorage.getItem("token")
    
    if (user && token) {
      get().setUser(user)
    } else {
      get().clearUser()
    }
  },
}))

// Initialize user on store creation
useUserStore.getState().initializeUser()