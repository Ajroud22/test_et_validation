// src/pages/dashboard/users/UsersList.tsx
import { useEffect } from "react"

import { Trash2 } from "lucide-react"

import { User } from "@/types/models/user"

import usePagination from "@/hooks/use-pagination"
import useTable from "@/hooks/use-table"

import { useAppGlobalStore } from "@/store/app-global-store"

import {
  useDeleteUser,
  useToggleCanCreate,
  useUsers,
} from "@/features/dashboard/use-api/use-users"

import IconButton from "@/components/buttons/icon-button"
import DataView from "@/components/data-view"

export default function UsersList() {
  const { setConfig, resetConfig } = useAppGlobalStore()

  // Fetch users (no pagination on backend yet)
  const { data: users, isFetching } = useUsers()
  const toggleCanCreate = useToggleCanCreate()
  const deleteUser = useDeleteUser()

  // Pagination hooks (for DataView UI)
  const paginationMethods = usePagination()

  // Get values from paginator
  const { page, rowsPerPage } = paginationMethods.paginator
  const { debouncedSearch } = paginationMethods

  // Filter users by debounced search text (on username and email)
  const filteredUsers =
    users?.filter((user) => {
      if (!debouncedSearch) return true
      const searchLower = debouncedSearch.toLowerCase()
      return (
        user.username.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower)
      )
    }) || []

  // Implement proper pagination
  const startIndex = (page - 1) * rowsPerPage
  const endIndex = startIndex + rowsPerPage
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex)
  const totalPages = Math.ceil(filteredUsers.length / rowsPerPage)

  // Proper pagination response
  const paginationResponse = {
    data: paginatedUsers,
    total: filteredUsers.length,
    lastPage: totalPages,
    currentPage: page,
  }

  // Define table columns
  const table = useTable<User>({
    paginationResponse: paginationResponse,
    rowsPerPage: paginationMethods.paginator.rowsPerPage,
    columns: [
      { accessorKey: "userId", header: "ID" },
      { accessorKey: "username", header: "Username" },
      { accessorKey: "email", header: "Email" },
      {
        header: "Can Create",
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.original.canCreate}
            onChange={() =>
              toggleCanCreate.mutate({
                id: row.original.userId,
                canCreate: !row.original.canCreate,
              })
            }
          />
        ),
      },
      {
        header: "Actions",
        cell: ({ row }) => (
          <div className="flex justify-center gap-2">
            <IconButton
              title="Delete"
              onClick={() => deleteUser.mutate(row.original.userId)}
              icon={Trash2}
              className="text-red-500"
            />
          </div>
        ),
      },
    ],
  })

  // Page title & breadcrumbs
  useEffect(() => {
    setConfig({
      breadCrumbs: [],
      pageTitle: "Liste des utilisateurs",
    })
    return () => {
      resetConfig()
    }
  }, [setConfig, resetConfig])

  return (
    <DataView
      data={paginatedUsers}
      table={table}
      isFetching={isFetching}
      searchTextPlaceholder="Search users..."
      paginatorMethods={paginationMethods}
      totalPages={totalPages}
      renderCard={(user: User) => (
        <div
          key={user.userId}
          className="rounded-lg border bg-white p-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">{user.username}</h3>
              <p className="text-sm text-gray-600">{user.email}</p>
              <p className="text-xs text-gray-500">ID: {user.userId}</p>
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={user.canCreate}
                  onChange={() =>
                    toggleCanCreate.mutate({
                      id: user.userId,
                      canCreate: !user.canCreate,
                    })
                  }
                  className="h-4 w-4 cursor-pointer rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                Can Create
              </label>
              <IconButton
                title="Delete"
                onClick={() => deleteUser.mutate(user.userId)}
                icon={Trash2}
                className="text-red-500"
              />
            </div>
          </div>
        </div>
      )}
    />
  )
}
