// src/features/dashboard/api/type-api.ts
import { Type, TypePayload } from "@/types/models/type.ts"

import axiosClient from "@/lib/axios.ts"

export const getTypes = () =>
  axiosClient.get<Type[]>("/types").then((res) => res.data)

export const getType = (id: number) =>
  axiosClient.get<Type>(`/types/${id}`).then((res) => res.data)

export const createType = (data: TypePayload) =>
  axiosClient.post<Type>("/types", data).then((res) => res.data)

export const updateType = (id: number, data: TypePayload) =>
  axiosClient.put<Type>(`/types/${id}`, data).then((res) => res.data)

export const deleteType = (id: number) =>
  axiosClient
    .delete<{ message: string }>(`/types/${id}`)
    .then((res) => res.data)
