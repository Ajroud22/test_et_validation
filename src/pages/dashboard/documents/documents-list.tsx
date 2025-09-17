import { useEffect, useState } from "react"

import { Edit2, FileText, Trash2 } from "lucide-react"
import { useNavigate } from "react-router-dom"

import usePagination from "@/hooks/use-pagination"
import useTable from "@/hooks/use-table"

import {
  useDeleteDocument,
  useDocuments,
  useUpdateDocumentPartial,
} from "@/features/dashboard/use-api/use-documents"

import IconButton from "@/components/buttons/icon-button"
import DataView from "@/components/data-view"

export default function DocumentsPage() {
  const navigate = useNavigate()
  const { data: documentsRaw, isLoading, isError } = useDocuments()
  const deleteDocument = useDeleteDocument()
  const updateDocumentPartial = useUpdateDocumentPartial()

  // Initialize pagination with 10 items per page
  const paginationMethods = usePagination({
    page: 1,
    rowsPerPage: 10,
    paginated: true,
    search: "",
    orderType: "desc",
    orderBy: "",
  })

  const [updatingDocId, setUpdatingDocId] = useState<number | null>(null)

  // Get values from paginator
  const { page, rowsPerPage } = paginationMethods.paginator
  const { debouncedSearch } = paginationMethods

  // Filter documents by debounced search text (on docName)
  const filteredDocuments =
    documentsRaw?.data.filter((doc) =>
      doc.docName.toLowerCase().includes(debouncedSearch.toLowerCase())
    ) || []

  // Implement proper pagination
  const startIndex = (page - 1) * rowsPerPage
  const endIndex = startIndex + rowsPerPage
  const paginatedDocuments = filteredDocuments.slice(startIndex, endIndex)
  const totalPages = Math.ceil(filteredDocuments.length / rowsPerPage)

  // Proper pagination response
  const paginationResponse = {
    data: paginatedDocuments,
    total: filteredDocuments.length,
    lastPage: totalPages,
    currentPage: page,
  }

  // Table columns setup for useTable hook
  const table = useTable({
    paginationResponse: paginationResponse,
    rowsPerPage: paginationMethods.paginator.rowsPerPage,
    columns: [
      { accessorKey: "docName", header: "Name" },
      {
        accessorKey: "isValidated",
        header: "Validated",
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.original.isValidated}
            disabled={updatingDocId === row.original.docId}
            onChange={(e) =>
              handleToggle(row.original.docId, "isValidated", e.target.checked)
            }
            className="h-5 w-5 cursor-pointer rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
        ),
      },
      {
        accessorKey: "isActivated",
        header: "Activated",
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.original.isActivated}
            disabled={updatingDocId === row.original.docId}
            onChange={(e) =>
              handleToggle(row.original.docId, "isActivated", e.target.checked)
            }
            className="h-5 w-5 cursor-pointer rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
        ),
      },
      {
        header: "Actions",
        cell: ({ row }) => {
          const doc = row.original
          const isUpdating = updatingDocId === doc.docId
          return (
            <div className="flex flex-wrap justify-end gap-2">
              <IconButton
                title="Generate"
                icon={FileText}
                onClick={() => navigate(`/documents/${doc.docId}/generate`)}
                disabled={isUpdating || deleteDocument.isPending}
                className="text-green-600"
              />
              <IconButton
                title="Edit"
                icon={Edit2}
                onClick={() => navigate(`/documents/${doc.docId}/edit`)}
                disabled={isUpdating || deleteDocument.isPending}
                className="text-yellow-600"
              />
              <IconButton
                title="Delete"
                icon={Trash2}
                onClick={() => deleteDocument.mutate(doc.docId)}
                disabled={deleteDocument.isPending || isUpdating}
                className="text-red-600"
              />
            </div>
          )
        },
      },
    ],
  })

  // Toggle handler to update partial doc data
  const handleToggle = (
    docId: number,
    field: "isValidated" | "isActivated",
    value: boolean
  ) => {
    setUpdatingDocId(docId)
    updateDocumentPartial.mutate(
      {
        id: docId,
        data: {
          [field]: value,
        },
      },
      {
        onSettled: () => setUpdatingDocId(null),
        onError: (error) => {
          // Error handling could be improved with toast notifications
        },
      }
    )
  }

  if (isLoading) return <div>Loading...</div>
  if (isError)
    return <div className="text-red-600">Failed to load documents.</div>

  return (
    <div className="rounded-lg bg-gray-50 p-6 shadow">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Documents</h1>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">
            Showing {startIndex + 1}-
            {Math.min(endIndex, filteredDocuments.length)} of{" "}
            {filteredDocuments.length} documents
          </div>
          <div className="text-sm text-gray-500">{rowsPerPage} per page</div>
        </div>
      </div>

      {filteredDocuments.length > 0 || debouncedSearch ? (
        <DataView
          data={paginatedDocuments}
          table={table}
          isFetching={isLoading}
          searchTextPlaceholder="Search documents..."
          paginatorMethods={paginationMethods}
          totalPages={totalPages}
          renderCard={(doc) => (
            <div
              key={doc.docId}
              className="rounded-lg border bg-white p-4 shadow-sm"
            >
              <h3 className="font-medium text-gray-900">{doc.docName}</h3>
              <div className="mt-2 flex items-center gap-4">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={doc.isValidated}
                    disabled={updatingDocId === doc.docId}
                    onChange={(e) =>
                      handleToggle(doc.docId, "isValidated", e.target.checked)
                    }
                    className="h-4 w-4 cursor-pointer rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  Validated
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={doc.isActivated}
                    disabled={updatingDocId === doc.docId}
                    onChange={(e) =>
                      handleToggle(doc.docId, "isActivated", e.target.checked)
                    }
                    className="h-4 w-4 cursor-pointer rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  Activated
                </label>
              </div>
              <div className="mt-3 flex gap-2">
                <IconButton
                  title="Generate"
                  icon={FileText}
                  onClick={() => navigate(`/documents/${doc.docId}/generate`)}
                  disabled={
                    updatingDocId === doc.docId || deleteDocument.isPending
                  }
                  className="text-green-600"
                />
                <IconButton
                  title="Edit"
                  icon={Edit2}
                  onClick={() => navigate(`/documents/${doc.docId}/edit`)}
                  disabled={
                    updatingDocId === doc.docId || deleteDocument.isPending
                  }
                  className="text-yellow-600"
                />
                <IconButton
                  title="Delete"
                  icon={Trash2}
                  onClick={() => deleteDocument.mutate(doc.docId)}
                  disabled={
                    deleteDocument.isPending || updatingDocId === doc.docId
                  }
                  className="text-red-600"
                />
              </div>
            </div>
          )}
        />
      ) : (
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
            No documents found
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            {debouncedSearch
              ? "Try adjusting your search terms."
              : "Get started by creating a new document."}
          </p>
        </div>
      )}
    </div>
  )
}
