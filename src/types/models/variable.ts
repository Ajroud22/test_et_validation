export interface Variable {
  varId: number
  varKey: string
  varDescription?: string
  variableType: "text" | "date" | "number" | "email" | "phone"
}

export interface VariablePayload {
  varKey: string
  varDescription?: string
  variableType: "text" | "date" | "number" | "email" | "phone"
}
