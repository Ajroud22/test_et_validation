import { Company, CompanyPayload } from "@/types/models/company.ts"

import axiosClient from "@/lib/axios.ts"

export const getCompanies = () => axiosClient.get<Company[]>("/companies")
export const getCompany = (id: number) =>
  axiosClient.get<Company>(`/companies/${id}`)
export const createCompany = (data: CompanyPayload) =>
  axiosClient.post<Company>("/companies", data)
export const updateCompany = (id: number, data: CompanyPayload) =>
  axiosClient.put<Company>(`/companies/${id}`, data)
export const deleteCompany = (id: number) =>
  axiosClient.delete<{ message: string }>(`/companies/${id}`)
