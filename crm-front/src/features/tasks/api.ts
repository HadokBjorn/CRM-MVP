import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { apiClient } from "@/lib/api-client"
import type { Task, TaskPriority, TaskStatus } from "@/types/crm"

const tasksKey = ["tasks"] as const

export interface TaskInput {
  title: string
  description?: string
  status?: TaskStatus
  priority?: TaskPriority
  dueDate?: string
  contactId?: string
  opportunityId?: string
}

export interface TasksFilter {
  status?: TaskStatus
}

export function useTasks(filter: TasksFilter = {}) {
  return useQuery({
    queryKey: [...tasksKey, filter],
    queryFn: async () =>
      (
        await apiClient.get<Task[]>("/tasks", {
          params: { status: filter.status },
        })
      ).data,
  })
}

export function useCreateTask() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (input: TaskInput) =>
      (await apiClient.post<Task>("/tasks", input)).data,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: tasksKey })
    },
  })
}

export function useUpdateTask() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...input }: Partial<TaskInput> & { id: string }) =>
      (await apiClient.patch<Task>(`/tasks/${id}`, input)).data,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: tasksKey })
    },
  })
}

export function useDeleteTask() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/tasks/${id}`)
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: tasksKey })
    },
  })
}
