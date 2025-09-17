import { useState } from "react"

import { Trash2 } from "lucide-react"

import { Company } from "@/types/models/company"

import usePagination from "@/hooks/use-pagination"
import useTable from "@/hooks/use-table"

import {
  useCompanies,
  useCreateCompany,
  useDeleteCompany,
} from "@/features/dashboard/use-api/use-companies"

import IconButton from "@/components/buttons/icon-button"
import DataView from "@/components/data-view"

export default function CompaniesPage() {
  const { data: companiesRaw, isLoading, isError } = useCompanies()
  const createCompany = useCreateCompany()
  const deleteCompany = useDeleteCompany()

  const [companyName, setCompanyName] = useState("")
  const [companyDescription, setCompanyDescription] = useState("")

  const paginationMethods = usePagination()

  // Get values from paginator
  const { page, rowsPerPage } = paginationMethods.paginator
  const { debouncedSearch } = paginationMethods

  // Filter companies by debounced search text (by name or description)
  const filteredCompanies = (companiesRaw || []).filter((company) => {
    if (!debouncedSearch) return true
    const searchLower = debouncedSearch.toLowerCase()
    return (
      company.companyName.toLowerCase().includes(searchLower) ||
      (company.companyDescription?.toLowerCase().includes(searchLower) ?? false)
    )
  })

  // Implement proper pagination
  const startIndex = (page - 1) * rowsPerPage
  const endIndex = startIndex + rowsPerPage
  const paginatedCompanies = filteredCompanies.slice(startIndex, endIndex)
  const totalPages = Math.ceil(filteredCompanies.length / rowsPerPage)

  // Proper pagination response
  const paginationResponse = {
    data: paginatedCompanies,
    total: filteredCompanies.length,
    lastPage: totalPages,
    currentPage: page,
  }

  // Table columns definition for useTable
  const table = useTable<Company>({
    paginationResponse: paginationResponse,
    rowsPerPage: paginationMethods.paginator.rowsPerPage,
    columns: [
      { accessorKey: "companyName", header: "Company Name" },
      {
        accessorKey: "companyDescription",
        header: "Description",
        cell: ({ row }) => row.original.companyDescription || "N/A",
      },
      {
        header: "Actions",
        cell: ({ row }) => {
          const company = row.original
          return (
            <IconButton
              title="Delete"
              icon={Trash2}
              onClick={() => deleteCompany.mutate(company.companyId)}
              disabled={deleteCompany.isPending}
              className="text-red-600"
            />
          )
        },
      },
    ],
  })

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    createCompany.mutate({ companyName, companyDescription })
    setCompanyName("")
    setCompanyDescription("")
  }

  if (isLoading) return <div>Loading companies...</div>
  if (isError)
    return <div className="text-red-600">Failed to load companies.</div>

  return (
    <div className="rounded-lg bg-gray-50 p-6 shadow">
      <h1 className="mb-6 text-2xl font-bold text-gray-800">Companies</h1>

      {/* Create form */}
      <form
        onSubmit={handleCreate}
        className="mb-6 flex flex-col gap-3 md:flex-row md:items-center"
      >
        <input
          type="text"
          placeholder="Company name"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 md:w-1/4"
          required
        />
        <input
          type="text"
          placeholder="Company description"
          value={companyDescription}
          onChange={(e) => setCompanyDescription(e.target.value)}
          className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 md:w-1/3"
        />
        <button
          type="submit"
          disabled={createCompany.isPending}
          className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white shadow-md transition hover:bg-blue-700 disabled:opacity-50"
        >
          {createCompany.isPending ? "Creating..." : "Create"}
        </button>
      </form>

      {/* DataView with search and pagination */}
      <DataView
        data={paginatedCompanies}
        table={table}
        isFetching={isLoading}
        searchTextPlaceholder="Search companies..."
        paginatorMethods={paginationMethods}
        totalPages={totalPages}
        renderCard={(company: Company) => (
          <div
            key={company.companyId}
            className="rounded-lg border bg-white p-4 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">
                  {company.companyName}
                </h3>
                <p className="text-sm text-gray-600">
                  {company.companyDescription || "N/A"}
                </p>
              </div>
              <IconButton
                title="Delete"
                icon={Trash2}
                onClick={() => deleteCompany.mutate(company.companyId)}
                disabled={deleteCompany.isPending}
                className="text-red-600"
              />
            </div>
          </div>
        )}
      />
    </div>
  )
}
