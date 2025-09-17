import { useMutation } from "@tanstack/react-query"
import { AxiosResponse } from "axios"

import { User } from "@/types/models/user"

import { registerUser } from "@/lib/auth-api.ts"

export default function useRegister() {
  return useMutation<
    AxiosResponse<User>,
    Error,
    Parameters<typeof registerUser>[0]
  >({
    mutationFn: (data) => registerUser(data),
  })
}
