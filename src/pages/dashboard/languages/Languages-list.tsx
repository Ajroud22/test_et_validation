import React, { useState } from "react"

import { Check, Edit2, Trash2, X } from "lucide-react"

import usePagination from "@/hooks/use-pagination"
import useTable from "@/hooks/use-table"

import {
  useCreateLanguage,
  useDeleteLanguage,
  useLanguages,
  useUpdateLanguage,
} from "@/features/dashboard/use-api/use-languages"

import IconButton from "@/components/buttons/icon-button"
import DataView from "@/components/data-view"

export default function LanguagesPage() {
  const { data: languagesRaw, isLoading, isError } = useLanguages()
  const createLanguage = useCreateLanguage()
  const deleteLanguage = useDeleteLanguage()
  const updateLanguage = useUpdateLanguage()

  // Create form state
  const [langName, setLangName] = useState("")

  // Editing states
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editName, setEditName] = useState("")

  // Pagination hook
  const paginationMethods = usePagination()

  // Get values from paginator
  const { page, rowsPerPage } = paginationMethods.paginator
  const { debouncedSearch } = paginationMethods

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!langName.trim()) return
    createLanguage.mutate(
      { langName: langName.trim() },
      {
        onSuccess: () => setLangName(""),
        onError: (error) => {
          // Error handling could be improved with toast notifications
        },
      }
    )
  }

  const startEditing = (language: { langId: number; langName: string }) => {
    setEditingId(language.langId)
    setEditName(language.langName)
  }

  const handleUpdate = () => {
    if (editingId === null || !editName.trim()) return
    updateLanguage.mutate(
      {
        id: editingId,
        payload: { langName: editName.trim() },
      },
      {
        onSuccess: () => setEditingId(null),
        onError: (error) => {
          // Error handling could be improved with toast notifications
        },
      }
    )
  }

  // Filter languages by debounced search text
  const filteredLanguages = (languagesRaw || []).filter((language) => {
    if (!debouncedSearch) return true
    const searchLower = debouncedSearch.toLowerCase()
    return language.langName.toLowerCase().includes(searchLower)
  })

  // Implement proper pagination
  const startIndex = (page - 1) * rowsPerPage
  const endIndex = startIndex + rowsPerPage
  const paginatedLanguages = filteredLanguages.slice(startIndex, endIndex)
  const totalPages = Math.ceil(filteredLanguages.length / rowsPerPage)

  // Proper pagination response
  const paginationResponse = {
    data: paginatedLanguages,
    total: filteredLanguages.length,
    lastPage: totalPages,
    currentPage: page,
  }

  // Setup table columns
  const table = useTable({
    paginationResponse: paginationResponse,
    rowsPerPage: paginationMethods.paginator.rowsPerPage,
    columns: [
      { accessorKey: "langName", header: "Language Name" },
      {
        header: "Actions",
        cell: ({ row }) => {
          const language = row.original
          const isEditing = editingId === language.langId

          if (isEditing) {
            return (
              <>
                <IconButton
                  title="Save"
                  icon={Check}
                  onClick={handleUpdate}
                  disabled={updateLanguage.isPending || !editName.trim()}
                  className="text-green-600"
                />
                <IconButton
                  title="Cancel"
                  icon={X}
                  onClick={() => setEditingId(null)}
                  disabled={updateLanguage.isPending}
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
                onClick={() => startEditing(language)}
                disabled={
                  createLanguage.isPending ||
                  deleteLanguage.isPending ||
                  updateLanguage.isPending
                }
                className="text-yellow-600"
              />
              <IconButton
                title="Delete"
                icon={Trash2}
                onClick={() => deleteLanguage.mutate(language.langId)}
                disabled={
                  deleteLanguage.isPending ||
                  createLanguage.isPending ||
                  updateLanguage.isPending
                }
                className="text-red-600"
              />
            </>
          )
        },
      },
    ],
  })

  if (isLoading) return <div>Loading languages...</div>
  if (isError)
    return <div className="text-red-600">Failed to load languages.</div>

  return (
    <div className="rounded-lg bg-gray-50 p-6 shadow">
      <h1 className="mb-6 text-2xl font-bold text-gray-800">
        Manage Languages
      </h1>

      {/* Create Form */}
      <form
        onSubmit={handleCreate}
        className="mb-6 flex flex-col items-start gap-3 md:flex-row md:items-center"
      >
        <input
          type="text"
          placeholder="Language name"
          value={langName}
          onChange={(e) => setLangName(e.target.value)}
          className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 md:w-1/4"
          required
          disabled={createLanguage.isPending}
        />
        <button
          type="submit"
          disabled={createLanguage.isPending}
          className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white shadow-md transition hover:bg-blue-700 disabled:opacity-50"
        >
          {createLanguage.isPending ? "Creating..." : "Create"}
        </button>
      </form>

      {/* DataView with search and pagination */}
      <DataView
        data={paginatedLanguages}
        table={table}
        isFetching={isLoading}
        searchTextPlaceholder="Search languages..."
        paginatorMethods={paginationMethods}
        totalPages={totalPages}
        renderCard={(language) => {
          const isEditing = editingId === language.langId
          return (
            <div
              key={language.langId}
              className="rounded-lg border bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  {isEditing ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      disabled={updateLanguage.isPending}
                      autoFocus
                    />
                  ) : (
                    <h3 className="font-medium text-gray-900">
                      {language.langName}
                    </h3>
                  )}
                </div>
                <div className="ml-4 flex items-center gap-2">
                  {isEditing ? (
                    <>
                      <IconButton
                        title="Save"
                        icon={Check}
                        onClick={handleUpdate}
                        disabled={updateLanguage.isPending || !editName.trim()}
                        className="text-green-600"
                      />
                      <IconButton
                        title="Cancel"
                        icon={X}
                        onClick={() => setEditingId(null)}
                        disabled={updateLanguage.isPending}
                        className="text-gray-600"
                      />
                    </>
                  ) : (
                    <>
                      <IconButton
                        title="Edit"
                        icon={Edit2}
                        onClick={() => startEditing(language)}
                        disabled={
                          createLanguage.isPending ||
                          deleteLanguage.isPending ||
                          updateLanguage.isPending
                        }
                        className="text-yellow-600"
                      />
                      <IconButton
                        title="Delete"
                        icon={Trash2}
                        onClick={() => deleteLanguage.mutate(language.langId)}
                        disabled={
                          deleteLanguage.isPending ||
                          createLanguage.isPending ||
                          updateLanguage.isPending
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
