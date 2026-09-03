import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { apiClient } from "@/lib/api-client"
import type { Activity, ActivityType } from "@/types/crm"

const activitiesKey = (contactId: string) =>
  ["contacts", "detail", contactId, "activities"] as const

export interface ActivityInput {
  content: string
  type?: ActivityType
}

export function useContactActivities(contactId: string | undefined) {
  return useQuery({
    queryKey: contactId ? activitiesKey(contactId) : ["activities", "disabled"],
    queryFn: async () =>
      (await apiClient.get<Activity[]>(`/contacts/${contactId}/activities`))
        .data,
    enabled: Boolean(contactId),
  })
}

export function useCreateActivity(contactId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (input: ActivityInput) =>
      (
        await apiClient.post<Activity>(
          `/contacts/${contactId}/activities`,
          input
        )
      ).data,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: activitiesKey(contactId) })
    },
  })
}
