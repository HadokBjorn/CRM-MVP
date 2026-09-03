import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { apiClient } from "@/lib/api-client"
import type { Household } from "@/types/crm"

const householdsKey = ["households"] as const

export interface HouseholdInput {
  name: string
  notes?: string
}

export function useHouseholds() {
  return useQuery({
    queryKey: householdsKey,
    queryFn: async () => (await apiClient.get<Household[]>("/households")).data,
  })
}

export function useCreateHousehold() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (input: HouseholdInput) =>
      (await apiClient.post<Household>("/households", input)).data,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: householdsKey })
    },
  })
}

export function useDeleteHousehold() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/households/${id}`)
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: householdsKey })
    },
  })
}
