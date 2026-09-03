import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { apiClient } from "@/lib/api-client"
import type { Opportunity, OpportunityStage } from "@/types/crm"

const opportunitiesKey = ["opportunities"] as const

export interface OpportunityInput {
  title: string
  contactId: string
  amount?: number
  stage?: OpportunityStage
  closeDate?: string
}

export function useOpportunities() {
  return useQuery({
    queryKey: opportunitiesKey,
    queryFn: async () =>
      (await apiClient.get<Opportunity[]>("/opportunities")).data,
  })
}

export function useCreateOpportunity() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (input: OpportunityInput) =>
      (await apiClient.post<Opportunity>("/opportunities", input)).data,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: opportunitiesKey })
    },
  })
}

export function useDeleteOpportunity() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/opportunities/${id}`)
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: opportunitiesKey })
    },
  })
}
