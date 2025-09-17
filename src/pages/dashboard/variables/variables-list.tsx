import React, { useEffect, useMemo, useState } from "react"

import { Check, Edit2, Trash2, X } from "lucide-react"

import { Variable } from "@/types/models/variable"

import { useAutoRefresh } from "@/hooks/use-auto-refresh"
// your updated interface
import usePagination from "@/hooks/use-pagination"
import useTable from "@/hooks/use-table"

import {
  useCreateVariable,
  useDeleteVariable,
  useUpdateVariable,
  useVariables,
} from "@/features/dashboard/use-api/use-variables"

import LoadingOverlay from "@/components/ui/loading-overlay"

import IconButton from "@/components/buttons/icon-button"
import DataView from "@/components/data-view"

export default function VariablesPage() {
  const { data: variablesRaw, isLoading, isError } = useVariables()
  const createVariable = useCreateVariable()
  const deleteVariable = useDeleteVariable()
  const updateVariable = useUpdateVariable()
  const { refreshWithLoading, isRefreshing } = useAutoRefresh()

  const variableOptions: Variable["variableType"][] = [
    "text",
    "date",
    "number",
    "email",
    "phone",
  ]

  // Controlled form inputs for creation
  const [varKey, setVarKey] = useState("")
  const [varDescription, setVarDescription] = useState("")
  const [variableType, setVariableType] =
    useState<Variable["variableType"]>("text")

  // Controlled form inputs for editing
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editKey, setEditKey] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const [editVariableType, setEditVariableType] =
    useState<Variable["variableType"]>("text")

  const paginationMethods = usePagination()

  // Get values from paginator
  const { page, rowsPerPage } = paginationMethods.paginator
  const { debouncedSearch } = paginationMethods

  // Handle create
  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    createVariable.mutate(
      { varKey, varDescription, variableType },
      {
        onSuccess: () => {
          setVarKey("")
          setVarDescription("")
          setVariableType("text")
          refreshWithLoading(800, "Variable créée avec succès!")
        },
      }
    )
  }

  // Start editing a variable
  const startEditing = (variable: Variable) => {
    setEditingId(variable.varId)
    setEditKey(variable.varKey)
    setEditDescription(variable.varDescription || "")
    setEditVariableType(variable.variableType)
  }

  // Save updated variable
  const handleUpdate = () => {
    if (editingId === null) return

    updateVariable.mutate(
      {
        id: editingId,
        payload: {
          varKey: editKey,
          varDescription: editDescription,
          variableType: editVariableType,
        },
      },
      {
        onSuccess: () => {
          setEditingId(null)
          refreshWithLoading(800, "Variable mise à jour!")
        },
        onError: (error) => {
          // Error handling could be improved with toast notifications
        },
      }
    )
  }

  // Filter variables by debounced search text
  const filteredVariables = (variablesRaw || []).filter((variable) => {
    if (!debouncedSearch) return true
    const searchLower = debouncedSearch.toLowerCase()
    return (
      variable.varKey.toLowerCase().includes(searchLower) ||
      (variable.varDescription?.toLowerCase().includes(searchLower) ?? false) ||
      variable.variableType.toLowerCase().includes(searchLower)
    )
  })

  // Implement proper pagination
  const startIndex = (page - 1) * rowsPerPage
  const endIndex = startIndex + rowsPerPage
  const paginatedVariables = filteredVariables.slice(startIndex, endIndex)
  const totalPages = Math.ceil(filteredVariables.length / rowsPerPage)

  // Proper pagination response
  const paginationResponse = {
    data: paginatedVariables,
    total: filteredVariables.length,
    lastPage: totalPages,
    currentPage: page,
  }

  const table = useTable<Variable>({
    paginationResponse: paginationResponse,
    rowsPerPage: paginationMethods.paginator.rowsPerPage,
    columns: [
      { accessorKey: "varKey", header: "Key" },
      {
        accessorKey: "varDescription",
        header: "Description",
        cell: ({ row }) => row.original.varDescription || "N/A",
      },
      {
        accessorKey: "variableType",
        header: "Type",
        cell: ({ row }) =>
          editingId === row.original.varId ? (
            <select
              value={editVariableType}
              onChange={(e) =>
                setEditVariableType(e.target.value as Variable["variableType"])
              }
              className="w-full rounded border px-2 py-1"
              required
            >
              {variableOptions.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          ) : (
            row.original.variableType || "text"
          ),
      },
      {
        header: "Actions",
        cell: ({ row }) => {
          const variable = row.original
          const isEditing = editingId === variable.varId
          if (isEditing) {
            return (
              <>
                <IconButton
                  title="Save"
                  icon={Check}
                  onClick={handleUpdate}
                  disabled={updateVariable.isPending}
                  className="text-green-600"
                />
                <IconButton
                  title="Cancel"
                  icon={X}
                  onClick={() => setEditingId(null)}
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
                onClick={() => startEditing(variable)}
                disabled={
                  createVariable.isPending ||
                  deleteVariable.isPending ||
                  updateVariable.isPending
                }
                className="text-yellow-600"
              />
              <IconButton
                title="Delete"
                icon={Trash2}
                onClick={() =>
                  deleteVariable.mutate(variable.varId, {
                    onSuccess: () =>
                      refreshWithLoading(800, "Variable supprimée!"),
                  })
                }
                disabled={
                  deleteVariable.isPending ||
                  createVariable.isPending ||
                  updateVariable.isPending
                }
                className="text-red-600"
              />
            </>
          )
        },
      },
    ],
  })

  if (isLoading) return <div>Loading variables...</div>
  if (isError)
    return <div className="text-red-600">Failed to load variables.</div>

  return (
    <>
      <LoadingOverlay
        isVisible={isRefreshing}
        message="Mise à jour en cours..."
      />
      <div className="rounded-lg bg-gray-50 p-6 shadow">
        <h1 className="mb-6 text-2xl font-bold text-gray-800">Variables</h1>

        {/* Create Form */}
        <form
          onSubmit={handleCreate}
          className="mb-6 flex flex-col items-start gap-3 md:flex-row md:items-center"
        >
          <input
            type="text"
            placeholder="Variable key"
            value={varKey}
            onChange={(e) => setVarKey(e.target.value)}
            className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 md:w-1/4"
            required
          />
          <input
            type="text"
            placeholder="Variable description"
            value={varDescription}
            onChange={(e) => setVarDescription(e.target.value)}
            className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 md:w-1/3"
          />
          <select
            value={variableType}
            onChange={(e) =>
              setVariableType(e.target.value as Variable["variableType"])
            }
            className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 md:w-1/6"
            required
          >
            {variableOptions.map((type) => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
          <button
            type="submit"
            disabled={createVariable.isPending}
            className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white shadow-md transition hover:bg-blue-700 disabled:opacity-50"
          >
            {createVariable.isPending ? "Creating..." : "Create"}
          </button>
        </form>

        {/* DataView */}
        <DataView
          data={paginatedVariables}
          table={table}
          isFetching={isLoading}
          searchTextPlaceholder="Search variables..."
          paginatorMethods={paginationMethods}
          totalPages={totalPages}
          renderCard={(variable: Variable) => {
            const isEditing = editingId === variable.varId
            return (
              <div
                key={variable.varId}
                className="rounded-lg border bg-white p-4 shadow-sm"
              >
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Key:
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editKey}
                        onChange={(e) => setEditKey(e.target.value)}
                        className="mt-1 w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="mt-1 text-gray-900">{variable.varKey}</p>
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
                        {variable.varDescription || "N/A"}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Type:
                    </label>
                    {isEditing ? (
                      <select
                        value={editVariableType}
                        onChange={(e) =>
                          setEditVariableType(
                            e.target.value as Variable["variableType"]
                          )
                        }
                        className="mt-1 w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      >
                        {variableOptions.map((type) => (
                          <option key={type} value={type}>
                            {type.charAt(0).toUpperCase() + type.slice(1)}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <p className="mt-1 text-gray-900">
                        {variable.variableType}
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
                          disabled={updateVariable.isPending}
                          className="text-green-600"
                        />
                        <IconButton
                          title="Cancel"
                          icon={X}
                          onClick={() => setEditingId(null)}
                          className="text-gray-600"
                        />
                      </>
                    ) : (
                      <>
                        <IconButton
                          title="Edit"
                          icon={Edit2}
                          onClick={() => startEditing(variable)}
                          disabled={
                            createVariable.isPending ||
                            deleteVariable.isPending ||
                            updateVariable.isPending
                          }
                          className="text-yellow-600"
                        />
                        <IconButton
                          title="Delete"
                          icon={Trash2}
                          onClick={() =>
                            deleteVariable.mutate(variable.varId, {
                              onSuccess: () =>
                                refreshWithLoading(800, "Variable supprimée!"),
                            })
                          }
                          disabled={
                            deleteVariable.isPending ||
                            createVariable.isPending ||
                            updateVariable.isPending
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
    </>
  )
}
