// src/features/dashboard/api/variable-api.ts
import { Variable, VariablePayload } from "@/types/models/variable.ts"

import axiosClient from "@/lib/axios.ts"

export const getVariables = () =>
  axiosClient.get<Variable[]>("/variables").then((res) => res.data)

export const getVariable = (id: number) =>
  axiosClient.get<Variable>(`/variables/${id}`).then((res) => res.data)

export const createVariable = (data: VariablePayload) =>
  axiosClient.post<Variable>("/variables", data).then((res) => res.data)

export const updateVariable = (id: number, data: VariablePayload) =>
  axiosClient.put<Variable>(`/variables/${id}`, data).then((res) => res.data)

export const deleteVariable = (id: number) =>
  axiosClient
    .delete<{ message: string }>(`/variables/${id}`)
    .then((res) => res.data)
