import { Download, FileText, Trash2 } from "lucide-react"
import { useNavigate } from "react-router-dom"

import axiosClient from "@/lib/axios.ts"

import usePagination from "@/hooks/use-pagination"
import useTable from "@/hooks/use-table"

import {
  useDeleteGeneratedDocument,
  useMyGeneratedDocuments,
} from "@/features/dashboard/use-api/use-generated-documents"

import IconButton from "@/components/buttons/icon-button"
import DataView from "@/components/data-view"

export default function MyGeneratedDocumentsPage() {
  const navigate = useNavigate()
  const { data, isLoading, isError } = useMyGeneratedDocuments()
  const deleteGeneratedDocument = useDeleteGeneratedDocument()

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

  // Filter documents by debounced search text
  const filteredDocuments = documents.filter((doc) => {
    if (!debouncedSearch) return true
    const searchLower = debouncedSearch.toLowerCase()
    return (
      doc.template?.docName?.toLowerCase().includes(searchLower) ||
      doc.generatedFileName?.toLowerCase().includes(searchLower)
    )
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

  // Handle download function
  const handleDownload = async (genId: number) => {
    try {
      const token = localStorage.getItem("token")
      const response = await axiosClient.get(
        `/generated-documents/${genId}/download`,
        {
          responseType: "blob",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement("a")
      link.href = url
      link.setAttribute("download", `document_genere_${genId}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (error) {
      alert("Échec du téléchargement du PDF")
    }
  }

  // Table setup without "Utilisateur" column
  const table = useTable({
    paginationResponse: paginationResponse,
    rowsPerPage: paginationMethods.paginator.rowsPerPage,
    columns: [
      {
        accessorKey: "template.docName",
        header: "Document Original",
      },
      {
        accessorKey: "created_at",
        header: "Date de Génération",
        cell: ({ row }) => {
          const doc = row.original
          return (
            <span className="text-sm text-gray-600">
              {doc.created_at
                ? new Date(doc.created_at).toLocaleDateString("fr-FR")
                : "N/A"}
            </span>
          )
        },
      },
      {
        header: "Actions",
        cell: ({ row }) => {
          const doc = row.original
          return (
            <div className="flex flex-wrap justify-end gap-2">
              <IconButton
                title="Télécharger"
                icon={Download}
                onClick={() => handleDownload(doc.genId)}
                disabled={deleteGeneratedDocument.isPending}
                className="text-green-600"
              />
              <IconButton
                title="Supprimer"
                icon={Trash2}
                onClick={() => deleteGeneratedDocument.mutate(doc.genId)}
                disabled={deleteGeneratedDocument.isPending}
                className="text-red-600"
              />
            </div>
          )
        },
      },
    ],
  })

  if (isLoading) return <div>Chargement des documents générés...</div>
  if (isError)
    return (
      <div className="text-red-600">
        Erreur lors du chargement des documents générés.
      </div>
    )

  return (
    <div className="mx-auto mt-12 max-w-6xl rounded-lg bg-gray-50 p-6 shadow">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">
          Mes Documents Générés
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
            Aucun document généré trouvé
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Aucun document généré trouvé. Générez des documents pour les voir
            ici.
          </p>
          <div className="mt-6">
            <button
              onClick={() => navigate("/my-documents")}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <FileText className="h-4 w-4" />
              Voir Mes Documents
            </button>
          </div>
        </div>
      ) : (
        <DataView
          data={paginatedDocuments}
          table={table}
          isFetching={isLoading}
          searchTextPlaceholder="Rechercher des documents générés..."
          paginatorMethods={paginationMethods}
          totalPages={totalPages}
          renderCard={(doc) => (
            <div
              key={doc.genId}
              className="rounded-lg border bg-white p-4 shadow-sm"
            >
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Document Original:
                  </label>
                  <p className="mt-1 font-medium text-gray-900">
                    {doc.template?.docName || "Document Inconnu"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Date de Génération:
                  </label>
                  <p className="mt-1 text-gray-900">
                    {doc.created_at
                      ? new Date(doc.created_at).toLocaleDateString("fr-FR")
                      : "N/A"}
                  </p>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <IconButton
                    title="Télécharger"
                    icon={Download}
                    onClick={() => handleDownload(doc.genId)}
                    disabled={deleteGeneratedDocument.isPending}
                    className="text-green-600"
                  />
                  <IconButton
                    title="Supprimer"
                    icon={Trash2}
                    onClick={() => deleteGeneratedDocument.mutate(doc.genId)}
                    disabled={deleteGeneratedDocument.isPending}
                    className="text-red-600"
                  />
                </div>
              </div>
            </div>
          )}
        />
      )}
    </div>
  )
}
