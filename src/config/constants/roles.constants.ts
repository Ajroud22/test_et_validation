export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  MANAGER: 'manager',
} as const

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES]

export const isAdmin = (role: string): boolean => {
  return role === USER_ROLES.ADMIN
}

export const hasAdminAccess = (role: string): boolean => {
  return role === USER_ROLES.ADMIN
}