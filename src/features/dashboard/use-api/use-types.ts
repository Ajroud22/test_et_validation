// src/features/dashboard/use-api/use-types.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { Type, TypePayload } from "@/types/models/type.ts"

import {
  createType,
  deleteType,
  getTypes,
  updateType,
} from "@/features/dashboard/api/type-api.ts"

export function useTypes() {
  return useQuery<Type[]>({
    queryKey: ["types"],
    queryFn: getTypes,
  })
}

export function useCreateType() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: TypePayload) => createType(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["types"] })
    },
  })
}

export function useUpdateType() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: { id: number; payload: TypePayload }) =>
      updateType(data.id, data.payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["types"] })
    },
  })
}

export function useDeleteType() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteType(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["types"] })
    },
  })
}
