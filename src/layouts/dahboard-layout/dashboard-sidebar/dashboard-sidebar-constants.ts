import {
  Building, Dot, FileOutput, FileText,
  Globe,
  House,
  Layers,
  ListChecks,
  UserCheck,
} from "lucide-react"

import { SidebarGroup } from "./dashboard-sidebar.type"

export const SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    title: "sidebar.dashboard",
    items: [
      {
        label: "sidebar.home",
        icon: House,
        path: "/dashboard",
      },
    ],
  },
  {
    title: "management",
    items: [
      {
        label: "sidebar.users",
        icon: UserCheck,
        path: "/dashboard/users",
      },
      {
        label: "Sociétés",
        icon: Building,
        path: "/dashboard/companies",
      },
      {
        label: "Documents",
        icon: FileText,
        path: "/dashboard/documents",
        subItems: [
          {
            label: "Tous les documents",
            path: "/dashboard/documents",
            icon: Dot,
          },
          {
            label: "Documents Générés",
            path: "/dashboard/generated-documents",
            icon: FileOutput,
          },
        ],
      },
      {
        label: "Langues",
        icon: Globe,
        path: "/dashboard/languages",
      },
      {
        label: "Types",
        icon: Layers,
        path: "/dashboard/types",
      },
      {
        label: "Variables",
        icon: ListChecks,
        path: "/dashboard/variables",
      },
    ],
  },
]
