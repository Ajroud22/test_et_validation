import { Language, LanguagePayload } from "@/types/models/language.ts"

import axiosClient from "@/lib/axios.ts"

// Always unwrap `.data` directly here!
export const getLanguages = () =>
  axiosClient.get<Language[]>("/languages").then((res) => res.data)

export const getLanguage = (id: number) =>
  axiosClient.get<Language>(`/languages/${id}`).then((res) => res.data)

export const createLanguage = (data: LanguagePayload) =>
  axiosClient.post<Language>("/languages", data).then((res) => res.data)

export const updateLanguage = (id: number, data: LanguagePayload) =>
  axiosClient.put<Language>(`/languages/${id}`, data).then((res) => res.data)

export const deleteLanguage = (id: number) =>
  axiosClient
    .delete<{ message: string }>(`/languages/${id}`)
    .then((res) => res.data)
