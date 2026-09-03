import axios from "axios"
import { getDevRole } from "@/lib/dev-role"

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:3000/api",
})

apiClient.interceptors.request.use((config) => {
  config.headers.set("x-dev-role", getDevRole())
  return config
})

/** Formato padronizado pelo HttpExceptionFilter do crm-api. */
export interface ApiErrorBody {
  statusCode: number
  message: string | string[]
  path: string
  timestamp: string
}

export function getApiErrorMessage(
  error: unknown,
  fallback = "Algo deu errado"
): string {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    const message = error.response?.data?.message
    if (Array.isArray(message)) return message.join(", ")
    if (message) return message
  }
  return fallback
}
