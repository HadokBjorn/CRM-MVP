import { useState } from "react"
import { Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Link } from "react-router-dom"
import { PageHeader } from "@/components/page-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useDevRole } from "@/hooks/use-dev-role"
import { getApiErrorMessage } from "@/lib/api-client"
import { useDeleteTask, useTasks, useUpdateTask } from "@/features/tasks/api"
import { TaskFormDialog } from "@/features/tasks/task-form-dialog"
import {
  TASK_STATUSES,
  taskPriorityLabel,
  taskStatusLabel,
} from "@/features/tasks/labels"
import type { TaskStatus } from "@/types/crm"

const ALL_STATUSES = "ALL"

function formatDueDate(value: string | null) {
  if (!value) return "—"
  return new Date(value).toLocaleDateString("pt-BR")
}

export function TasksPage() {
  const [statusFilter, setStatusFilter] = useState<string>(ALL_STATUSES)
  const { data: tasks, isLoading } = useTasks({
    status:
      statusFilter === ALL_STATUSES ? undefined : (statusFilter as TaskStatus),
  })
  const updateTask = useUpdateTask()
  const deleteTask = useDeleteTask()
  const { role } = useDevRole()
  const isAdmin = role === "ADMIN"

  function handleStatusChange(id: string, status: TaskStatus) {
    updateTask.mutate(
      { id, status },
      {
        onError: (error) =>
          toast.error(
            getApiErrorMessage(error, "Não foi possível atualizar a tarefa")
          ),
      }
    )
  }

  function handleDelete(id: string) {
    deleteTask.mutate(id, {
      onSuccess: () => toast.success("Tarefa removida"),
      onError: (error) =>
        toast.error(
          getApiErrorMessage(error, "Não foi possível remover a tarefa")
        ),
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Tarefas"
        description="Ações acionáveis — o alvo dos futuros workflows automáticos."
        action={<TaskFormDialog />}
      />

      <Select
        value={statusFilter}
        onValueChange={(value) => setStatusFilter(value ?? ALL_STATUSES)}
      >
        <SelectTrigger className="w-56">
          <SelectValue>
            {(value: string) =>
              value === ALL_STATUSES
                ? "Todos os status"
                : taskStatusLabel(value as TaskStatus)
            }
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL_STATUSES}>Todos os status</SelectItem>
          {TASK_STATUSES.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Título</TableHead>
              <TableHead>Contato</TableHead>
              <TableHead>Prioridade</TableHead>
              <TableHead>Vencimento</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-1">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 3 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell colSpan={6}>
                    <Skeleton className="h-5 w-full" />
                  </TableCell>
                </TableRow>
              ))
            ) : tasks && tasks.length > 0 ? (
              tasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell className="font-medium">{task.title}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {task.contact ? (
                      <Link
                        to={`/contacts/${task.contact.id}`}
                        className="hover:underline"
                      >
                        {task.contact.firstName} {task.contact.lastName}
                      </Link>
                    ) : (
                      "—"
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {taskPriorityLabel(task.priority)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatDueDate(task.dueDate)}
                  </TableCell>
                  <TableCell>
                    <Select
                      value={task.status}
                      onValueChange={(value) =>
                        handleStatusChange(task.id, value as TaskStatus)
                      }
                    >
                      <SelectTrigger size="sm" className="w-40">
                        <SelectValue>
                          {taskStatusLabel(task.status)}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {TASK_STATUSES.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={!isAdmin || deleteTask.isPending}
                      title={
                        isAdmin
                          ? "Remover tarefa"
                          : "Só o papel ADMIN pode remover"
                      }
                      onClick={() => handleDelete(task.id)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="py-8 text-center text-muted-foreground"
                >
                  Nenhuma tarefa cadastrada ainda.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
