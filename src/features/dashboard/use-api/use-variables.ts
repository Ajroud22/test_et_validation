// src/features/dashboard/use-api/use-variables.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { Variable, VariablePayload } from "@/types/models/variable.ts"

import {
  createVariable,
  deleteVariable,
  getVariables,
  updateVariable,
} from "@/features/dashboard/api/variable-api.ts"

export function useVariables() {
  return useQuery<Variable[]>({
    queryKey: ["variables"],
    queryFn: getVariables,
  })
}

export function useCreateVariable() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: VariablePayload) => createVariable(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["variables"] })
    },
  })
}

export function useUpdateVariable() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: { id: number; payload: VariablePayload }) =>
      updateVariable(data.id, data.payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["variables"] })
    },
  })
}

export function useDeleteVariable() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteVariable(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["variables"] })
    },
  })
}
