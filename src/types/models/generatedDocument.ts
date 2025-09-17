export interface GeneratedDocument {
  genId: number
  template_id: number
  user_id: number
  variables: Record<string, string>
  content: string
  createdBy?: number
  updatedBy?: number
  deletedBy?: number
  created_at?: string
}

export interface CreateGeneratedDocumentPayload {
  docId: number
  variables: Record<string, string>
}
