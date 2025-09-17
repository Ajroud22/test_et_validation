import { Document, DocumentPayload } from "@/types/models/document.ts"

import axiosClient from "@/lib/axios.ts"

export const getDocuments = () => axiosClient.get<Document[]>("/documents")

export const getDocument = (id: number) =>
  axiosClient.get<Document>(`/documents/${id}`)

export const createDocument = (data: DocumentPayload) =>
  axiosClient.post<Document>("/documents", data)

export const updateDocument = (id: number, data: DocumentPayload) =>
  axiosClient.put<Document>(`/documents/${id}`, data)

export const deleteDocument = (id: number) =>
  axiosClient.delete<{ message: string }>(`/documents/${id}`)

export async function updateDocumentPartial(
  id: number,
  data: Partial<{ isValidated: boolean; isActivated: boolean }>
) {
  return axiosClient.patch(`/documents/${id}/partial`, data)
}
