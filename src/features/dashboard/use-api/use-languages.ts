import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { Language, LanguagePayload } from "@/types/models/language.ts"

import {
  createLanguage,
  deleteLanguage,
  getLanguages,
  updateLanguage, // <- import this from your API
} from "@/features/dashboard/api/language-api.ts"

export function useLanguages() {
  return useQuery<Language[]>({
    queryKey: ["languages"],
    queryFn: getLanguages,
  })
}

export function useCreateLanguage() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: LanguagePayload) => createLanguage(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["languages"] })
    },
  })
}

export function useDeleteLanguage() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => deleteLanguage(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["languages"] })
    },
  })
}

// Add this:
export function useUpdateLanguage() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: LanguagePayload }) =>
      updateLanguage(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["languages"] })
    },
  })
}
