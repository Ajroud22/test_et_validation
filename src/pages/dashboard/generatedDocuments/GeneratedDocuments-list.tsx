import React, { useMemo, useState } from "react"

import { useQueryClient } from "@tanstack/react-query"
import { Download, Trash2 } from "lucide-react"

import axiosClient from "@/lib/axios.ts"

import usePagination from "@/hooks/use-pagination"
import useTable from "@/hooks/use-table"

import {
  useDeleteGeneratedDocument,
  useGeneratedDocuments,
} from "@/features/dashboard/use-api/use-generatedDocuments"

import IconButton from "@/components/buttons/icon-button"
import DataView from "@/components/data-view"

export default function GeneratedDocumentsPage() {
  const queryClient = useQueryClient()
  const { data, isLoading, isError } = useGeneratedDocuments()
  const deleteGenerated = useDeleteGeneratedDocument()

  const paginationMethods = usePagination()

  const generatedDocuments = Array.isArray(data?.data) ? data.data : []

  const table = useTable({
    paginationResponse: {
      data: generatedDocuments,
      total: generatedDocuments.length,
      lastPage: 1,
    },
    rowsPerPage: paginationMethods.paginator.rowsPerPage,
    columns: [
      {
        accessorKey: "template.docName",
        header: "Document Name",
        cell: (info) => info.getValue() || "N/A",
      },
      {
        accessorKey: "user_id",
        header: "User ID",
      },
      {
        accessorKey: "variables",
        header: "Variables",
        cell: (info) => {
          const vars = info.getValue()
          if (!vars || Object.keys(vars).length === 0)
            return <em>No variables</em>

          return (
            <ul className="max-h-24 list-inside list-disc overflow-y-auto">
              {Object.entries(vars).map(([key, value]) => (
                <li key={key}>
                  <strong>{key}:</strong> {value}
                </li>
              ))}
            </ul>
          )
        },
      },
      {
        accessorKey: "created_at",
        header: "Created At",
        cell: (info) =>
          new Date(info.getValue() || "").toLocaleString() || "N/A",
      },
      {
        header: "Actions",
        cell: ({ row }) => {
          const doc = row.original
          return (
            <div className="flex gap-2">
              <IconButton
                title="Delete"
                icon={Trash2}
                className="text-red-600"
                onClick={() => deleteGenerated.mutate(doc.genId)}
              />
              <IconButton
                title="Download PDF"
                icon={Download}
                className="text-green-600"
                onClick={() => handleDownload(doc.genId)}
              />
            </div>
          )
        },
      },
    ],
  })

  async function handleDownload(genId: number) {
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
      link.setAttribute("download", `generated_document_${genId}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (error) {
      alert("Failed to download PDF")
    }
  }

  return (
    <div className="rounded-lg bg-gray-50 p-6 shadow">
      <h1 className="mb-6 text-2xl font-bold text-gray-800">
        Documents générés
      </h1>

      <DataView
        data={generatedDocuments}
        table={table}
        isFetching={isLoading}
        isError={isError}
        searchTextPlaceholder="Search generated documents..."
        paginatorMethods={paginationMethods}
        totalPages={1}
      />
    </div>
  )
}
