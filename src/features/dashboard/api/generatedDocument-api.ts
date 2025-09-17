import {
  CreateGeneratedDocumentPayload,
  GeneratedDocument,
} from "@/types/models/generatedDocument.ts"

import axiosClient from "@/lib/axios.ts"

export interface PaginatedGeneratedDocuments {
  current_page: number
  data: GeneratedDocument[]
  total: number
}

export const getGeneratedDocuments = () =>
  axiosClient.get("/generated-documents").then((res) => res.data)

export const getGeneratedDocument = (id: number) =>
  axiosClient.get<GeneratedDocument>(`/generated-documents/${id}`)

export const createGeneratedDocument = (data: CreateGeneratedDocumentPayload) =>
  axiosClient.post<GeneratedDocument>("/generated-documents", data)

export const updateGeneratedDocument = (
  id: number,
  variables: Record<string, string>
) => axiosClient.put<GeneratedDocument>(`/generated-documents/${id}`, variables)

export const deleteGeneratedDocument = (id: number) =>
  axiosClient.delete(`/generated-documents/${id}`)
