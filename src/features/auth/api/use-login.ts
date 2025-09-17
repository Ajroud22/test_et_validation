// src/features/auth/api/use-login.ts
import { useMutation } from "@tanstack/react-query"
import { AxiosError, AxiosResponse } from "axios"
import { useNavigate } from "react-router-dom"

import i18nInstance from "@/locales/i18n"

import { AuthResponse } from "@/types/models/auth-response"

import { ROUTER_PATHS } from "@/config/constants/paths.constants"
import { LocalStorageKeysEnum } from "@/config/enums/local-storage.enum"

import { useToast } from "@/hooks/use-toast"

import { persistData } from "@/helpers/local-storage.helpers"
import { useUserStore } from "@/store/user-store"

import { LoginFormType } from "../schemas/login-form.schema"
import { loginUser } from "../services"

// ✅ New

export default function useLogin() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { setUser } = useUserStore()

  const mutation = useMutation<
    AxiosResponse<AuthResponse>,
    AxiosError,
    LoginFormType
  >({
    mutationKey: ["login"],
    mutationFn: loginUser,
    onSuccess: (response) => {
      // ✅ Store user & token
      persistData(LocalStorageKeysEnum.User, response.data.user)
      persistData(LocalStorageKeysEnum.Token, response.data.token)

      // ✅ Update user store
      setUser(response.data.user)

      // ✅ Redirect to documents or dashboard
      navigate(ROUTER_PATHS.DashboardPaths.DashboardRootPath)

      toast({
        title: i18nInstance.t("auth.login_success"),
        variant: "success",
      })
    },
    onError: () => {
      toast({
        title: i18nInstance.t("auth.login_error"),
        variant: "destructive",
      })
    },
  })

  return mutation
}
