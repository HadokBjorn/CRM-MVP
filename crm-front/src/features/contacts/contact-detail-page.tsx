import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { toast } from "sonner"
import { Link, useParams } from "react-router-dom"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Textarea } from "@/components/ui/textarea"
import { getApiErrorMessage } from "@/lib/api-client"
import { useContact } from "@/features/contacts/api"
import {
  useContactActivities,
  useCreateActivity,
} from "@/features/activities/api"

function formatDate(value: string) {
  return new Date(value).toLocaleString("pt-BR")
}

export function ContactDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { data: contact, isLoading } = useContact(id)
  const { data: activities, isLoading: isLoadingActivities } =
    useContactActivities(id)
  const createActivity = useCreateActivity(id ?? "")
  const [note, setNote] = useState("")

  function handleAddNote(event: React.FormEvent) {
    event.preventDefault()
    if (!note.trim()) return
    createActivity.mutate(
      { content: note },
      {
        onSuccess: () => setNote(""),
        onError: (error) =>
          toast.error(
            getApiErrorMessage(error, "Não foi possível adicionar a nota")
          ),
      }
    )
  }

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-40 w-full" />
      </div>
    )
  }

  if (!contact) {
    return <p className="text-muted-foreground">Contato não encontrado.</p>
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Button variant="ghost" size="sm" render={<Link to="/contacts" />}>
          <ArrowLeft />
          Contatos
        </Button>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">
            {contact.firstName} {contact.lastName}
          </h1>
          {contact.household ? (
            <Badge variant="secondary">{contact.household.name}</Badge>
          ) : null}
        </div>
        <p className="text-sm text-muted-foreground">
          {contact.email || "sem e-mail"} · {contact.phone || "sem telefone"}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Oportunidades</CardTitle>
              <CardDescription>Pipeline ligado a este contato</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              {contact.opportunities && contact.opportunities.length > 0 ? (
                contact.opportunities.map((opportunity) => (
                  <div
                    key={opportunity.id}
                    className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
                  >
                    <span>{opportunity.title}</span>
                    <Badge variant="outline">{opportunity.stage}</Badge>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  Nenhuma oportunidade.
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tarefas</CardTitle>
              <CardDescription>
                Ações pendentes com este contato
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              {contact.tasks && contact.tasks.length > 0 ? (
                contact.tasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
                  >
                    <span>{task.title}</span>
                    <Badge variant="outline">{task.status}</Badge>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">Nenhuma tarefa.</p>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Feed de atividades</CardTitle>
            <CardDescription>
              Notas e interações — base para o feed em tempo real (WebSocket) do
              roadmap.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <form onSubmit={handleAddNote} className="flex flex-col gap-2">
              <Textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Registrar uma nota, ligação ou reunião..."
              />
              <Button
                type="submit"
                className="self-end"
                disabled={createActivity.isPending || !note.trim()}
              >
                {createActivity.isPending ? "Salvando..." : "Adicionar nota"}
              </Button>
            </form>

            <div className="flex flex-col gap-3">
              {isLoadingActivities ? (
                <Skeleton className="h-16 w-full" />
              ) : activities && activities.length > 0 ? (
                activities.map((activity) => (
                  <div key={activity.id} className="rounded-md border p-3">
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <Badge variant="secondary">{activity.type}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {activity.author?.name ?? "—"} ·{" "}
                        {formatDate(activity.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm whitespace-pre-wrap">
                      {activity.content}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  Nenhuma atividade registrada ainda.
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
