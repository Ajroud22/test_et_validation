// src/features/dashboard/use-api/use-users.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import {
  CreateUserPayload,
  UpdateUserPayload,
  User,
} from "@/types/models/user.ts"

import {
  createUser,
  deleteUser,
  getUsers,
  patchUser,
  updateUser,
} from "@/features/dashboard/api/user-api.ts"

export function useUsers() {
  return useQuery<User[]>({
    queryKey: ["users"],
    queryFn: getUsers,
  })
}

export function useCreateUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateUserPayload) => createUser(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
  })
}

export function useUpdateUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdateUserPayload }) =>
      updateUser(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
  })
}

export function useToggleCanCreate() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, canCreate }: { id: number; canCreate: boolean }) =>
      patchUser(id, { canCreate }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
  })
}

export function useDeleteUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteUser(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
  })
}
