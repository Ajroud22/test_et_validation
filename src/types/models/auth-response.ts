// src/types/models/auth-response.ts
import { User } from "./user"

export interface AuthResponse {
  message: string
  user: User
  token: string
  token_type: string
}
