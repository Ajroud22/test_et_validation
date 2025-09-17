// src/features/auth/services/index.ts
import { AxiosResponse } from "axios"

import { AuthResponse } from "@/types/models/auth-response"

import axiosClient from "@/lib/axios"

export const loginUser = async (data: {
  email: string
  password: string
}): Promise<AxiosResponse<AuthResponse>> => {
  return axiosClient.post<AuthResponse>("/login", data)
}

export const registerUser = async (data: {
  username: string
  email: string
  password: string
  password_confirmation: string
  company_id?: number | null
}): Promise<AxiosResponse<AuthResponse>> => {
  return axiosClient.post<AuthResponse>("/register", data)
}

export const logoutUser = async (): Promise<AxiosResponse<void>> => {
  return axiosClient.post("/logout")
}
