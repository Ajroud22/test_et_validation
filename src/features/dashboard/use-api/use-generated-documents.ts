import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import axiosClient from "@/lib/axios.ts"

export const getMyGeneratedDocuments = () =>
  axiosClient.get("/generated-documents") // Use the correct endpoint

// Fetch all my generated documents
export const useMyGeneratedDocuments = () =>
  useQuery({
    queryKey: ["myGeneratedDocuments"],
    queryFn: getMyGeneratedDocuments,
    select: (res) => res.data?.data || res.data, // Handle both data.data and data structures
  })

// Delete generated document
export const deleteGeneratedDocument = (id: number) =>
  axiosClient.delete(`/generated-documents/${id}`)

export const useDeleteGeneratedDocument = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteGeneratedDocument,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myGeneratedDocuments"] })
      queryClient.invalidateQueries({ queryKey: ["generated-documents"] }) // Also invalidate the main query
    },
  })
}