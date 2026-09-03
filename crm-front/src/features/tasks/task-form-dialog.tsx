import { useState } from "react"
import { Plus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useContacts } from "@/features/contacts/api"
import { contactFullName } from "@/features/contacts/contact-label"
import { useCreateTask } from "@/features/tasks/api"
import { TASK_PRIORITIES, taskPriorityLabel } from "@/features/tasks/labels"
import { getApiErrorMessage } from "@/lib/api-client"
import type { TaskPriority } from "@/types/crm"

const NO_CONTACT = "none"

export function TaskFormDialog() {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState<TaskPriority>("MEDIUM")
  const [dueDate, setDueDate] = useState("")
  const [contactId, setContactId] = useState(NO_CONTACT)

  const { data: contacts } = useContacts()
  const createTask = useCreateTask()

  function resetAndClose() {
    setOpen(false)
    setTitle("")
    setDescription("")
    setPriority("MEDIUM")
    setDueDate("")
    setContactId(NO_CONTACT)
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    createTask.mutate(
      {
        title,
        description: description || undefined,
        priority,
        dueDate: dueDate ? new Date(dueDate).toISOString() : undefined,
        contactId: contactId === NO_CONTACT ? undefined : contactId,
      },
      {
        onSuccess: () => {
          toast.success("Tarefa criada")
          resetAndClose()
        },
        onError: (error) => {
          toast.error(
            getApiErrorMessage(error, "Não foi possível criar a tarefa")
          )
        },
      }
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>
        <Plus />
        Nova tarefa
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Nova tarefa</DialogTitle>
            <DialogDescription>
              Ação acionável, isolada ou de um workflow.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="task-title">Título</Label>
              <Input
                id="task-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Ligar para o cliente"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="task-description">Descrição</Label>
              <Textarea
                id="task-description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Opcional"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="task-priority">Prioridade</Label>
                <Select
                  value={priority}
                  onValueChange={(value) => setPriority(value as TaskPriority)}
                >
                  <SelectTrigger id="task-priority" className="w-full">
                    <SelectValue>
                      {(value: TaskPriority) => taskPriorityLabel(value)}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {TASK_PRIORITIES.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="task-due-date">Vencimento</Label>
                <Input
                  id="task-due-date"
                  type="date"
                  value={dueDate}
                  onChange={(event) => setDueDate(event.target.value)}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="task-contact">Contato relacionado</Label>
              <Select
                value={contactId}
                onValueChange={(value) => setContactId(value ?? NO_CONTACT)}
              >
                <SelectTrigger id="task-contact" className="w-full">
                  <SelectValue>
                    {(value: string) => {
                      if (value === NO_CONTACT) return "Nenhum"
                      const contact = contacts?.find(
                        (item) => item.id === value
                      )
                      return contact ? contactFullName(contact) : null
                    }}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={NO_CONTACT}>Nenhum</SelectItem>
                  {contacts?.map((contact) => (
                    <SelectItem key={contact.id} value={contact.id}>
                      {contact.firstName} {contact.lastName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={createTask.isPending}>
              {createTask.isPending ? "Salvando..." : "Salvar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
