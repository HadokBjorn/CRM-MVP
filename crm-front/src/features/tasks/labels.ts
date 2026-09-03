import type { TaskPriority, TaskStatus } from "@/types/crm"

export const TASK_STATUSES: { value: TaskStatus; label: string }[] = [
  { value: "PENDING", label: "Pendente" },
  { value: "IN_PROGRESS", label: "Em andamento" },
  { value: "DONE", label: "Concluída" },
  { value: "CANCELLED", label: "Cancelada" },
]

export const TASK_PRIORITIES: { value: TaskPriority; label: string }[] = [
  { value: "LOW", label: "Baixa" },
  { value: "MEDIUM", label: "Média" },
  { value: "HIGH", label: "Alta" },
]

export function taskStatusLabel(status: TaskStatus) {
  return TASK_STATUSES.find((item) => item.value === status)?.label ?? status
}

export function taskPriorityLabel(priority: TaskPriority) {
  return (
    TASK_PRIORITIES.find((item) => item.value === priority)?.label ?? priority
  )
}
