import { useNavigate } from "react-router-dom"

import { useAutoRefresh } from "@/hooks/use-auto-refresh"
import usePagination from "@/hooks/use-pagination"
import useTable from "@/hooks/use-table"

import { useUserStore } from "@/store/user-store"

import {
  useDocuments,
  useUpdateDocumentPartial,
} from "@/features/dashboard/use-api/use-documents"
import {
  useDeleteCompanyDocument,
  useMyCompanyDocuments,
} from "@/features/dashboard/use-api/use-mydocuments"

import DataView from "@/components/data-view"

export default function MyDocumentsPage() {
  const navigate = useNavigate()
  const { user } = useUserStore()
  const { refreshAfterDelay } = useAutoRefresh()

  // Use different API calls based on user permissions
  const {
    data: myCompanyData,
    isLoading: isLoadingMyCompany,
    isError: isErrorMyCompany,
  } = useMyCompanyDocuments()
  const {
    data: allDocumentsData,
    isLoading: isLoadingAllDocs,
    isError: isErrorAllDocs,
  } = useDocuments()

  // Choose data source based on user permissions
  const data = user?.canCreate ? allDocumentsData?.data : myCompanyData
  const isLoading = user?.canCreate ? isLoadingAllDocs : isLoadingMyCompany
  const isError = user?.canCreate ? isErrorAllDocs : isErrorMyCompany

  const updateDocumentPartial = useUpdateDocumentPartial()
  const deleteDocument = useDeleteCompanyDocument()

  // Handle checkbox changes for activate/validate
  const handleStatusChange = async (
    docId: number,
    field: "isActivated" | "isValidated",
    value: boolean
  ) => {
    try {
      await updateDocumentPartial.mutateAsync({
        id: docId,
        data: { [field]: value },
      })
      refreshAfterDelay(500)
    } catch (error) {
      // Error handling could be improved with toast notifications
    }
  }

  // Handle document deletion
  const handleDeleteDocument = async (docId: number) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce document ?")) {
      try {
        await deleteDocument.mutateAsync(docId)
        refreshAfterDelay(500)
      } catch (error) {
        // Error handling could be improved with toast notifications
      }
    }
  }

  // Initialize pagination with 10 items per page
  const paginationMethods = usePagination({
    page: 1,
    rowsPerPage: 10,
    paginated: true,
    search: "",
    orderType: "desc",
    orderBy: "",
  })

  // Defensive data extraction (assuming data is array or undefined)
  const documents = Array.isArray(data) ? data : []

  // Get values from paginator
  const { page, rowsPerPage } = paginationMethods.paginator
  const { debouncedSearch } = paginationMethods

  // Filter documents based on user permissions and search text
  const filteredDocuments = documents.filter((doc) => {
    // For canCreate users, filter to show only company documents (since they get all documents from /documents endpoint)
    if (user?.canCreate) {
      // Filter by company ID if user has one
      if (user.companyId && doc.companyId !== user.companyId) {
        return false
      }
    }
    // For normal users, no additional filtering needed since /my-company-documents already filters

    // Apply search filter
    if (!debouncedSearch) return true
    const searchLower = debouncedSearch.toLowerCase()
    return doc.docName.toLowerCase().includes(searchLower)
  })

  // Implement proper pagination
  const startIndex = (page - 1) * rowsPerPage
  const endIndex = startIndex + rowsPerPage
  const paginatedDocuments = filteredDocuments.slice(startIndex, endIndex)
  const totalPages = Math.ceil(filteredDocuments.length / rowsPerPage)

  // Proper pagination response for table hook
  const paginationResponse = {
    data: paginatedDocuments,
    total: filteredDocuments.length,
    lastPage: totalPages,
    currentPage: page,
    perPage: rowsPerPage,
  }

  // Table setup
  const table = useTable({
    paginationResponse: paginationResponse,
    rowsPerPage: paginationMethods.paginator.rowsPerPage,
    columns: [
      { accessorKey: "docName", header: "Nom du Document" },
      {
        header: "Fichier Word",
        cell: ({ row }) => {
          const doc = row.original
          return doc.fileName ? (
            <div className="flex items-center">
              <svg
                className="mr-1 h-4 w-4 text-blue-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                  clipRule="evenodd"
                />
              </svg>
              <span
                className="max-w-32 truncate text-sm text-gray-700"
                title={doc.fileName}
              >
                {doc.fileName}
              </span>
            </div>
          ) : (
            <span className="text-sm text-gray-400">Aucun fichier</span>
          )
        },
      },
      {
        header: "Variables",
        cell: ({ row }) => {
          const doc = row.original
          const count = doc.variables?.length || 0
          return (
            <div className="flex items-center">
              <span
                className={`rounded px-2 py-1 text-xs ${count > 0 ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-600"}`}
              >
                {count} variable{count !== 1 ? "s" : ""}
              </span>
            </div>
          )
        },
      },
      ...(user?.canCreate
        ? [
            {
              header: "Activé",
              cell: ({ row }) => {
                const doc = row.original
                return (
                  <input
                    type="checkbox"
                    checked={doc.isActivated || false}
                    onChange={(e) =>
                      handleStatusChange(
                        doc.docId,
                        "isActivated",
                        e.target.checked
                      )
                    }
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    disabled={updateDocumentPartial.isPending}
                  />
                )
              },
            },
            {
              header: "Validé",
              cell: ({ row }) => {
                const doc = row.original
                return (
                  <input
                    type="checkbox"
                    checked={doc.isValidated || false}
                    onChange={(e) =>
                      handleStatusChange(
                        doc.docId,
                        "isValidated",
                        e.target.checked
                      )
                    }
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    disabled={updateDocumentPartial.isPending}
                  />
                )
              },
            },
          ]
        : []),
      {
        header: "Actions",
        cell: ({ row }) => {
          const doc = row.original
          return (
            <div className="flex flex-wrap gap-2">
              <button
                className="rounded bg-green-600 px-3 py-1 text-white transition-colors hover:bg-green-700"
                onClick={() => navigate(`/documents/${doc.docId}/generate`)}
                title="Générer le document"
              >
                Générer
              </button>
              {user?.canCreate && (
                <button
                  className="rounded bg-red-600 px-3 py-1 text-white transition-colors hover:bg-red-700"
                  onClick={() => handleDeleteDocument(doc.docId)}
                  title="Supprimer le document"
                  disabled={deleteDocument.isPending}
                >
                  Supprimer
                </button>
              )}
            </div>
          )
        },
      },
    ],
  })

  if (isLoading) return <div>Chargement des documents...</div>
  if (isError)
    return (
      <div className="text-red-600">
        Erreur lors du chargement des documents.
      </div>
    )

  return (
    <div className="mx-auto mt-12 max-w-6xl rounded-lg bg-gray-50 p-6 shadow">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">
          Mes Documents de l'Entreprise
        </h1>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">
            Affichage {startIndex + 1}-
            {Math.min(endIndex, filteredDocuments.length)} sur{" "}
            {filteredDocuments.length} documents
          </div>
          <div className="text-sm text-gray-500">{rowsPerPage} par page</div>
        </div>
      </div>

      {filteredDocuments.length === 0 && !debouncedSearch ? (
        <div className="py-12 text-center">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            Aucun document trouvé
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Aucun document trouvé pour votre entreprise.
          </p>
        </div>
      ) : (
        <DataView
          data={paginatedDocuments}
          table={table}
          isFetching={isLoading}
          searchTextPlaceholder="Rechercher des documents..."
          paginatorMethods={paginationMethods}
          totalPages={totalPages}
          renderCard={(doc) => (
            <div
              key={doc.docId}
              className="rounded-lg border bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">{doc.docName}</h3>
                  {user?.canCreate && (
                    <div className="mt-2 flex gap-4">
                      <label className="flex items-center gap-2 text-sm text-gray-600">
                        <input
                          type="checkbox"
                          checked={doc.isActivated || false}
                          onChange={(e) =>
                            handleStatusChange(
                              doc.docId,
                              "isActivated",
                              e.target.checked
                            )
                          }
                          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          disabled={updateDocumentPartial.isPending}
                        />
                        Activé
                      </label>
                      <label className="flex items-center gap-2 text-sm text-gray-600">
                        <input
                          type="checkbox"
                          checked={doc.isValidated || false}
                          onChange={(e) =>
                            handleStatusChange(
                              doc.docId,
                              "isValidated",
                              e.target.checked
                            )
                          }
                          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          disabled={updateDocumentPartial.isPending}
                        />
                        Validé
                      </label>
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    className="rounded bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700"
                    onClick={() => navigate(`/documents/${doc.docId}/generate`)}
                    title="Générer le document"
                  >
                    Générer
                  </button>
                  {user?.canCreate && (
                    <button
                      className="rounded bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
                      onClick={() => handleDeleteDocument(doc.docId)}
                      title="Supprimer le document"
                      disabled={deleteDocument.isPending}
                    >
                      Supprimer
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        />
      )}
    </div>
  )
}
