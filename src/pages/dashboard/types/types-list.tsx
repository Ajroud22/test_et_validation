import React, { useMemo, useState } from "react"

import { Check, Edit2, Trash2, X } from "lucide-react"

import { Type } from "@/types/models/type"

import usePagination from "@/hooks/use-pagination"
import useTable from "@/hooks/use-table"

import {
  useCreateType,
  useDeleteType,
  useTypes,
  useUpdateType,
} from "@/features/dashboard/use-api/use-types"

import IconButton from "@/components/buttons/icon-button"
import DataView from "@/components/data-view"

export default function TypesPage() {
  const { data: typesRaw, isLoading, isError } = useTypes()
  const createType = useCreateType()
  const deleteType = useDeleteType()
  const updateType = useUpdateType()

  // Create form states
  const [typeName, setTypeName] = useState("")
  const [typeDescription, setTypeDescription] = useState("")

  // Editing states
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editName, setEditName] = useState("")
  const [editDescription, setEditDescription] = useState("")

  // Pagination hook
  const paginationMethods = usePagination()

  // Get values from paginator
  const { page, rowsPerPage } = paginationMethods.paginator
  const { debouncedSearch } = paginationMethods

  // Handle create
  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    createType.mutate({ typeName, typeDescription })
    setTypeName("")
    setTypeDescription("")
  }

  // Start editing a type
  const startEditing = (type: Type) => {
    setEditingId(type.typeId)
    setEditName(type.typeName)
    setEditDescription(type.typeDescription || "")
  }

  // Save updated type
  const handleUpdate = () => {
    if (editingId === null) return

    updateType.mutate(
      {
        id: editingId,
        payload: {
          typeName: editName,
          typeDescription: editDescription,
        },
      },
      {
        onSuccess: () => setEditingId(null),
        onError: (error) => {
          // Error handling could be improved with toast notifications
        },
      }
    )
  }

  // Filter types by debounced search text
  const filteredTypes = (typesRaw || []).filter((type) => {
    if (!debouncedSearch) return true
    const searchLower = debouncedSearch.toLowerCase()
    return (
      type.typeName.toLowerCase().includes(searchLower) ||
      (type.typeDescription?.toLowerCase().includes(searchLower) ?? false)
    )
  })

  // Implement proper pagination
  const startIndex = (page - 1) * rowsPerPage
  const endIndex = startIndex + rowsPerPage
  const paginatedTypes = filteredTypes.slice(startIndex, endIndex)
  const totalPages = Math.ceil(filteredTypes.length / rowsPerPage)

  // Proper pagination response
  const paginationResponse = {
    data: paginatedTypes,
    total: filteredTypes.length,
    lastPage: totalPages,
    currentPage: page,
  }

  // Table columns
  const table = useTable<Type>({
    paginationResponse: paginationResponse,
    rowsPerPage: paginationMethods.paginator.rowsPerPage,
    columns: [
      { accessorKey: "typeName", header: "Name" },
      {
        accessorKey: "typeDescription",
        header: "Description",
        cell: ({ row }) => row.original.typeDescription || "N/A",
      },
      {
        header: "Actions",
        cell: ({ row }) => {
          const type = row.original
          const isEditing = editingId === type.typeId

          if (isEditing) {
            return (
              <>
                <IconButton
                  title="Save"
                  icon={Check}
                  onClick={handleUpdate}
                  disabled={updateType.isPending}
                  className="text-green-600"
                />
                <IconButton
                  title="Cancel"
                  icon={X}
                  onClick={() => setEditingId(null)}
                  disabled={updateType.isPending}
                  className="text-gray-600"
                />
              </>
            )
          }

          return (
            <>
              <IconButton
                title="Edit"
                icon={Edit2}
                onClick={() => startEditing(type)}
                disabled={
                  createType.isPending ||
                  deleteType.isPending ||
                  updateType.isPending
                }
                className="text-yellow-600"
              />
              <IconButton
                title="Delete"
                icon={Trash2}
                onClick={() => deleteType.mutate(type.typeId)}
                disabled={
                  deleteType.isPending ||
                  createType.isPending ||
                  updateType.isPending
                }
                className="text-red-600"
              />
            </>
          )
        },
      },
    ],
  })

  if (isLoading) return <div>Loading types...</div>
  if (isError) return <div className="text-red-600">Failed to load types.</div>

  return (
    <div className="rounded-lg bg-gray-50 p-6 shadow">
      <h1 className="mb-6 text-2xl font-bold text-gray-800">Types</h1>

      {/* Create Form */}
      <form
        onSubmit={handleCreate}
        className="mb-6 flex flex-col items-start gap-3 md:flex-row md:items-center"
      >
        <input
          type="text"
          placeholder="Type name"
          value={typeName}
          onChange={(e) => setTypeName(e.target.value)}
          className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 md:w-1/4"
          required
        />
        <input
          type="text"
          placeholder="Type description"
          value={typeDescription}
          onChange={(e) => setTypeDescription(e.target.value)}
          className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 md:w-1/3"
        />
        <button
          type="submit"
          disabled={createType.isPending}
          className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white shadow-md transition hover:bg-blue-700 disabled:opacity-50"
        >
          {createType.isPending ? "Creating..." : "Create"}
        </button>
      </form>

      {/* DataView with search and pagination */}
      <DataView
        data={paginatedTypes}
        table={table}
        isFetching={isLoading}
        searchTextPlaceholder="Search types..."
        paginatorMethods={paginationMethods}
        totalPages={totalPages}
        renderCard={(type: Type) => {
          const isEditing = editingId === type.typeId

          return (
            <div
              key={type.typeId}
              className="rounded-lg border bg-white p-4 shadow-sm"
            >
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Name:
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="mt-1 w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <p className="mt-1 text-gray-900">{type.typeName}</p>
                  )}
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Description:
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      className="mt-1 w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <p className="mt-1 text-gray-900">
                      {type.typeDescription || "N/A"}
                    </p>
                  )}
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  {isEditing ? (
                    <>
                      <IconButton
                        title="Save"
                        icon={Check}
                        onClick={handleUpdate}
                        disabled={updateType.isPending}
                        className="text-green-600"
                      />
                      <IconButton
                        title="Cancel"
                        icon={X}
                        onClick={() => setEditingId(null)}
                        disabled={updateType.isPending}
                        className="text-gray-600"
                      />
                    </>
                  ) : (
                    <>
                      <IconButton
                        title="Edit"
                        icon={Edit2}
                        onClick={() => startEditing(type)}
                        disabled={
                          createType.isPending ||
                          deleteType.isPending ||
                          updateType.isPending
                        }
                        className="text-yellow-600"
                      />
                      <IconButton
                        title="Delete"
                        icon={Trash2}
                        onClick={() => deleteType.mutate(type.typeId)}
                        disabled={
                          deleteType.isPending ||
                          createType.isPending ||
                          updateType.isPending
                        }
                        className="text-red-600"
                      />
                    </>
                  )}
                </div>
              </div>
            </div>
          )
        }}
      />
    </div>
  )
}
