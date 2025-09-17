import { Navigate, RouteObject } from "react-router-dom"

import { RoutesEnum } from "@/config/enums/routes.enum"

import RegisterPage from "@/pages/auth/register/RegisterPage.tsx"
import DocumentCreatePage from "@/pages/document/document-create"
import DocumentGeneratePage from "@/pages/document/document-generate"

import { authRoutes } from "./auth-routes"
import { dashboardRoutes } from "./dashboard-routes"
import MyDocumentsPage from "@/pages/document/my-documents.tsx"
import MyGeneratedDocumentsPage from "@/pages/document/my-generated-documents.tsx"
import DocumentUpdatePage from "@/pages/document/document-update.tsx"
import NotFoundPage from "@/pages/error/404-page.tsx"

export const routesConfig: RouteObject[] = [
  {
    path: RoutesEnum.Root,
    element: <Navigate to="/auth/login" />,
  },
  authRoutes,
  dashboardRoutes,
  {
    path: "/my-documents",
    element: <MyDocumentsPage />,
  },
  {
    path: "/my-generated-documents",
    element: <MyGeneratedDocumentsPage />,
  },
  {
    path: "/documents/create",
    element: <DocumentCreatePage />,
  },
  {
    path: RoutesEnum.Register,
    element: <RegisterPage />,
  },
  {
    path: "/documents/:docId/generate",
    element: <DocumentGeneratePage />,
  },
  {
    path: "documents/:docId/edit",
    element: <DocumentUpdatePage />,
  },
  {
    path: RoutesEnum.Any,
    element: <NotFoundPage />,
  },
]
