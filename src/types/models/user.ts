export type User = {
  userId: number
  username: string
  email: string
  role: string
  canCreate: boolean
  companyId?: number | null
  company?: {
    companyId: number
    companyName: string
    companyDescription?: string
  }
  email_verified_at?: string | null
}

export type CreateUserPayload = {
  username: string
  email: string
  password: string
  role: string
  canCreate?: boolean
  companyId?: number | null
}

export type UpdateUserPayload = Partial<CreateUserPayload>
