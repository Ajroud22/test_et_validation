import { useState, useCallback, useEffect } from "react"

import { Paginator, PaginatorMethods } from "@/types/interfaces/paginator"

import { APP_CONFIG } from "@/config/constants/app.constants"

const INITIAL_PAGINATOR: Paginator = {
  page: 1,
  rowsPerPage: APP_CONFIG.Pagination.ElementsPerPage.Min,
  paginated: true,
  search: "",
  orderType: "desc",
  orderBy: "",
}

// Custom hook for debounced search
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

export default function usePagination(
  initialPaginator?: Paginator
): PaginatorMethods {
  const [paginator, setPaginator] = useState<Paginator>(
    initialPaginator ?? INITIAL_PAGINATOR
  )
  const [searchInput, setSearchInput] = useState<string>(paginator.search)

  // Debounce search input by 300ms
  const debouncedSearch = useDebounce(searchInput, 300)

  // Update paginator when debounced search changes
  useEffect(() => {
    if (debouncedSearch !== paginator.search) {
      setPaginator((prev) => ({ ...prev, page: 1, search: debouncedSearch }))
    }
  }, [debouncedSearch, paginator.search])

  const changePage = (newPage: number) => {
    setPaginator((prev) => ({ ...prev, page: newPage }))
  }

  const changeOrderBy = (newOrderBy: string) => {
    const isDesc =
      paginator.orderBy === newOrderBy && paginator.orderType === "desc"
    setPaginator((prev) => ({
      ...prev,
      page: 1,
      orderBy: newOrderBy,
      orderType: isDesc ? "asc" : "desc",
    }))
  }

  const changeSearchText = useCallback((newSearchText: string) => {
    setSearchInput(newSearchText)
  }, [])

  const changeRowsPerPage = (newRowsPerPage: number) => {
    setPaginator((prev) => ({ ...prev, page: 1, rowsPerPage: newRowsPerPage }))
  }

  const resetPaginator = () => {
    const initial = initialPaginator ?? INITIAL_PAGINATOR
    setPaginator(initial)
    setSearchInput(initial.search)
  }

  return {
    paginator: {
      ...paginator,
      search: searchInput, // Immediate search input for UI
    },
    debouncedSearch, // Debounced search for filtering
    changePage,
    changeOrderBy,
    changeSearchText,
    changeRowsPerPage,
    resetPaginator,
  }
}
