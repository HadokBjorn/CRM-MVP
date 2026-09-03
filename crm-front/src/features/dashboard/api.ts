import { useQuery } from "@tanstack/react-query"
import { apiClient } from "@/lib/api-client"

interface HealthResponse {
  status: string
  database: "up" | "down"
}

export function useHealth() {
  return useQuery({
    queryKey: ["health"],
    queryFn: async () => (await apiClient.get<HealthResponse>("/health")).data,
    retry: false,
    refetchInterval: 30_000,
  })
}
