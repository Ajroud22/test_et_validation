import { useMutation } from "@tanstack/react-query"
import { AxiosResponse } from "axios"

import { logoutUser } from "@/lib/auth-api.ts"

export default function useLogout() {
  return useMutation<AxiosResponse<void>, Error, void>({
    mutationFn: logoutUser,
  })
}
