import { lazy } from "react"

import { Navigate, RouteObject } from "react-router-dom"

import { RoutesEnum } from "@/config/enums/routes.enum"

import DashboardLayout from "@/layouts/dahboard-layout"

import AdminGuard from "@/guards/admin-guard"

// Lazy-loaded pages for better performance
const DashboardPage = lazy(() => import("@/pages/dashboard"))
const UsersPage = lazy(() => import("@/pages/dashboard/users/UsersList"))
const CompaniesPage = lazy(
  () => import("@/pages/dashboard/companies/companies-list")
)
const DocumentsList = lazy(
  () => import("@/pages/dashboard/documents/documents-list")
)
const DocumentUpdatePage = lazy(
  () => import("@/pages/document/document-update")
)
const DocumentGeneratePage = lazy(
  () => import("@/pages/document/document-generate")
)
const GeneratedDocumentsPage = lazy(
  () => import("@/pages/dashboard/generatedDocuments/GeneratedDocuments-list")
)
const LanguagesPage = lazy(
  () => import("@/pages/dashboard/languages/Languages-list")
)
const TypesPage = lazy(() => import("@/pages/dashboard/types/types-list"))
const VariablesPage = lazy(
  () => import("@/pages/dashboard/variables/variables-list")
)

export const dashboardRoutes: RouteObject = {
  path: RoutesEnum.Dashboard,
  element: (
    <AdminGuard>
      <DashboardLayout />
    </AdminGuard>
  ),
  children: [
    {
      path: RoutesEnum.Root,
      element: <Navigate to={RoutesEnum.Home} />,
    },
    {
      path: RoutesEnum.Home,
      element: <DashboardPage />,
    },
    {
      path: "users",
      element: <UsersPage />,
    },
    {
      path: "companies",
      element: <CompaniesPage />,
    },
    {
      path: "documents",
      element: <DocumentsList />,
    },
    {
      path: "documents/:docId/edit",
      element: <DocumentUpdatePage />,
    },
    {
      path: "documents/:docId/generate",
      element: <DocumentGeneratePage />,
    },
    {
      path: "generated-documents",
      element: <GeneratedDocumentsPage />,
    },
    {
      path: "languages",
      element: <LanguagesPage />,
    },
    {
      path: "types",
      element: <TypesPage />,
    },
    {
      path: "variables",
      element: <VariablesPage />,
    },
  ],
}
