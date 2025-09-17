import { joinPaths } from "@/helpers/path.helpers"

import { RoutesEnum } from "../enums/routes.enum"

export const ROUTER_PATHS = {
  AuthPaths: {
    LoginPath: joinPaths([RoutesEnum.Root, RoutesEnum.Auth, RoutesEnum.Login]),
    RegisterPath: joinPaths([RoutesEnum.Root, RoutesEnum.Register]),
  },

  DashboardPaths: {
    DashboardRootPath: joinPaths([
      RoutesEnum.Root,
      RoutesEnum.Dashboard,
      RoutesEnum.Home,
    ]),

    ArticlesPaths: {
      List: joinPaths([
        RoutesEnum.Root,
        RoutesEnum.Dashboard,
        RoutesEnum.Articles,
      ]),

      Add: joinPaths([
        RoutesEnum.Root,
        RoutesEnum.Dashboard,
        RoutesEnum.Articles,
        RoutesEnum.Add,
      ]),
    },
  },
}
