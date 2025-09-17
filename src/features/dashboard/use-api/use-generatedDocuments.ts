import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import {
  createGeneratedDocument,
  deleteGeneratedDocument,
  getGeneratedDocument,
  getGeneratedDocuments,
  updateGeneratedDocument,
} from "@/features/dashboard/api/generatedDocument-api.ts"

export function useGeneratedDocuments() {
  return useQuery({
    queryKey: ["generated-documents"],
    queryFn: getGeneratedDocuments,
  })
}

export function useGeneratedDocument(id: number) {
  return useQuery({
    queryKey: ["generated-documents", id],
    queryFn: () => getGeneratedDocument(id),
  })
}

export function useCreateGeneratedDocument() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createGeneratedDocument,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["generated-documents"] })
    },
  })
}

export function useUpdateGeneratedDocument() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      variables,
    }: {
      id: number
      variables: Record<string, string>
    }) => updateGeneratedDocument(id, variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["generated-documents"] })
    },
  })
}

export function useDeleteGeneratedDocument() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteGeneratedDocument,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["generated-documents"] })
    },
  })
}
