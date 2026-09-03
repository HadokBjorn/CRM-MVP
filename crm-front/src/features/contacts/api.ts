import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { apiClient } from "@/lib/api-client"
import type { Contact } from "@/types/crm"

const contactsKey = ["contacts"] as const

export interface ContactInput {
  firstName: string
  lastName: string
  email?: string
  phone?: string
  householdId?: string
}

export interface ContactsFilter {
  search?: string
  householdId?: string
}

export function useContacts(filter: ContactsFilter = {}) {
  return useQuery({
    queryKey: [...contactsKey, filter],
    queryFn: async () =>
      (
        await apiClient.get<Contact[]>("/contacts", {
          params: {
            search: filter.search || undefined,
            householdId: filter.householdId,
          },
        })
      ).data,
    placeholderData: (previous) => previous,
  })
}

export function useContact(id: string | undefined) {
  return useQuery({
    queryKey: [...contactsKey, "detail", id],
    queryFn: async () => (await apiClient.get<Contact>(`/contacts/${id}`)).data,
    enabled: Boolean(id),
  })
}

export function useCreateContact() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (input: ContactInput) =>
      (await apiClient.post<Contact>("/contacts", input)).data,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: contactsKey })
    },
  })
}

export function useDeleteContact() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/contacts/${id}`)
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: contactsKey })
    },
  })
}
