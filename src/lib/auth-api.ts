import { AxiosResponse } from "axios"

import { User } from "@/types/models/user.ts"

import axiosClient from "@/lib/axios.ts"

export const registerUser = async (data: {
  username: string
  email: string
  password: string
  password_confirmation: string
  company_id?: number | null
}): Promise<AxiosResponse<User>> => {
  return axiosClient.post<User>("/register", data)
}

export const loginUser = async (data: {
  email: string
  password: string
}): Promise<AxiosResponse<User>> => {
  return axiosClient.post<User>("/login", data)
}

export const logoutUser = async (): Promise<AxiosResponse<void>> => {
  return axiosClient.post("/logout")
}
