export type Paginator = {
  page: number
  rowsPerPage: number
  search: string
  paginated?: boolean
  orderBy?: string
  orderType?: "asc" | "desc"
}

export type PaginatorMethods = {
  paginator: Paginator
  debouncedSearch: string
  changePage: (page: number) => void
  changeSearchText: (searchText: string) => void
  changeOrderBy: (orderBy: string) => void
  changeRowsPerPage: (rowsPerPage: number) => void
  resetPaginator: () => void
}
