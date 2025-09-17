import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { DocumentPayload } from "@/types/models/document.ts"

import {
  createDocument,
  deleteDocument,
  getDocument,
  getDocuments,
  updateDocument,
  updateDocumentPartial,
} from "@/features/dashboard/api/document-api.ts"

// 🔹 Fetch ALL documents
export const useDocuments = () =>
  useQuery({
    queryKey: ["documents"],
    queryFn: getDocuments,
  })

// 🔹 Fetch a single document by ID
export const useDocument = (id: number) =>
  useQuery({
    queryKey: ["documents", id],
    queryFn: () => getDocument(id),
  })

// 🔹 Create a new document
export const useCreateDocument = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: DocumentPayload) => createDocument(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] })
    },
  })
}

// 🔹 Update a document
export const useUpdateDocument = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: DocumentPayload }) =>
      updateDocument(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] })
    },
  })
}

// 🔹 Delete a document
export const useDeleteDocument = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteDocument(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] })
    },
  })
}

export function useUpdateDocumentPartial() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number
      data: Partial<{ isValidated: boolean; isActivated: boolean }>
    }) => updateDocumentPartial(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] })
      queryClient.invalidateQueries({ queryKey: ["myCompanyDocuments"] })
    },
  })
}
