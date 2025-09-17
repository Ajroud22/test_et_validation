// src/features/dashboard/api/user-api.ts
import {
  CreateUserPayload,
  UpdateUserPayload,
  User,
} from "@/types/models/user.ts"

import axiosClient from "@/lib/axios.ts"

export const getUsers = () =>
  axiosClient.get<User[]>("/users").then((res) => res.data)

export const getUser = (id: number) =>
  axiosClient.get<User>(`/users/${id}`).then((res) => res.data)

export const createUser = (payload: CreateUserPayload) =>
  axiosClient.post<User>("/users", payload).then((res) => res.data)

export const updateUser = (id: number, payload: UpdateUserPayload) =>
  axiosClient.put<User>(`/users/${id}`, payload).then((res) => res.data)

export const patchUser = (id: number, payload: Partial<User>) =>
  axiosClient.patch<User>(`/users/${id}`, payload).then((res) => res.data)

export const deleteUser = (id: number) =>
  axiosClient
    .delete<{ message: string }>(`/users/${id}`)
    .then((res) => res.data)
