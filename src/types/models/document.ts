// Interface for mapping extracted variables to list variables with types
export interface VariableAssignment {
  extractedVarName: string // The name extracted from the document (e.g., "nom")
  assignedVarId: number // The ID of the variable from the list
  assignedVarType: "text" | "date" | "number" | "email" | "phone" // Type from the assigned variable
}

export interface Document {
  docId: number
  docName: string
  isValidated: boolean
  isActivated: boolean
  userId: number
  companyId: number
  typeId: number
  langId: number
  variables?: number[]
  content?: string
  fileName?: string // Word file name
  extractedVariables?: string[] // Variables extracted from Word document
  variableAssignments?: VariableAssignment[] // Mapping of extracted variables to list variables
  uploadDate: string
  createdBy: number
  updatedBy?: number
  deletedBy?: number
}

export interface DocumentPayload {
  docName: string
  isValidated?: boolean
  isActivated?: boolean
  companyId: number
  typeId: number
  langId: number
  variables?: number[]
  content?: string
  fileName?: string // Word file name
  extractedVariables?: string[] // Variables extracted from Word document
  variableAssignments?: VariableAssignment[] // Mapping of extracted variables to list variables
  uploadDate?: string // You may omit this if backend sets it
  createdBy?: number
  updatedBy?: number
  deletedBy?: number
}
