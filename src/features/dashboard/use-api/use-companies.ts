import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

// For `Company` type
import { CompanyPayload } from "@/types/models/company"

import {
  createCompany,
  deleteCompany,
  getCompanies,
  getCompany,
  updateCompany,
} from "@/features/dashboard/api/company-api"

// All Companies
export function useCompanies() {
  return useQuery({
    queryKey: ["companies"],
    queryFn: async () => {
      const res = await getCompanies()
      return res.data // unwrap .data!
    },
  })
}

// Single Company by ID
export function useCompany(id: number) {
  return useQuery({
    queryKey: ["company", id],
    queryFn: async () => {
      const res = await getCompany(id)
      return res.data
    },
    enabled: !!id, // skip if id is undefined
  })
}

// Create Company
export function useCreateCompany() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CompanyPayload) => {
      const res = await createCompany(data)
      return res.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["companies"] })
    },
  })
}

// Update Company
export function useUpdateCompany() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: CompanyPayload }) => {
      const res = await updateCompany(id, data)
      return res.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["companies"] })
    },
  })
}

// Delete Company
export function useDeleteCompany() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: number) => {
      const res = await deleteCompany(id)
      return res.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["companies"] })
    },
  })
}
