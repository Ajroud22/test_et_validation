import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import axiosClient from "@/lib/axios.ts"

export const getMyCompanyDocuments = () =>
  axiosClient.get("/my-company-documents")

// Fetch all my company documents
export const useMyCompanyDocuments = () =>
  useQuery({
    queryKey: ["myCompanyDocuments"],
    queryFn: getMyCompanyDocuments,
    select: (res) => res.data, // unwrap data from axios response
  })

// Delete document belonging to company
export const deleteCompanyDocument = (id: number) =>
  axiosClient.delete(`/company-documents/${id}`)

export const useDeleteCompanyDocument = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteCompanyDocument,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myCompanyDocuments"] })
    },
  })
}
