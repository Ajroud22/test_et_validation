// src/lib/axios.ts
import axios from "axios"

import { CONFIG } from "@/config/config"
import { ROUTER_PATHS } from "@/config/constants/paths.constants"
import { LocalStorageKeysEnum } from "@/config/enums/local-storage.enum"

import {
  clearLocalStorage,
  getPersistedData,
} from "@/helpers/local-storage.helpers"

const axiosClient = axios.create({
  baseURL: CONFIG.ENDPOINT_BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  withCredentials: true,
})

// ✅ Add Authorization header if token exists
axiosClient.interceptors.request.use(
  (config) => {
    if (!config.headers) return config

    const token = getPersistedData<string>(LocalStorageKeysEnum.Token)

    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(error)
)

// ✅ Redirect on 401
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      clearLocalStorage()
      if (window.location.pathname !== ROUTER_PATHS.AuthPaths.LoginPath) {
        window.location.href = ROUTER_PATHS.AuthPaths.LoginPath
      }
    }
    return Promise.reject(error)
  }
)

export default axiosClient
