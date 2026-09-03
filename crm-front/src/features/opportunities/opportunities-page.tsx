import { Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Link } from "react-router-dom"
import { PageHeader } from "@/components/page-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
import {
  useDeleteOpportunity,
  useOpportunities,
} from "@/features/opportunities/api"
import { OpportunityFormDialog } from "@/features/opportunities/opportunity-form-dialog"
import { stageLabel } from "@/features/opportunities/stage"

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
})

export function OpportunitiesPage() {
  const { data: opportunities, isLoading } = useOpportunities()
  const deleteOpportunity = useDeleteOpportunity()
  const { role } = useDevRole()
  const isAdmin = role === "ADMIN"

  function handleDelete(id: string) {
    deleteOpportunity.mutate(id, {
      onSuccess: () => toast.success("Oportunidade removida"),
      onError: (error) =>
        toast.error(
          getApiErrorMessage(error, "Não foi possível remover a oportunidade")
        ),
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Oportunidades"
        description="Pipeline comercial. Um kanban com drag & drop fica para uma próxima etapa."
        action={<OpportunityFormDialog />}
      />

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Título</TableHead>
              <TableHead>Contato</TableHead>
              <TableHead>Estágio</TableHead>
              <TableHead>Valor</TableHead>
              <TableHead className="w-1">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 3 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell colSpan={5}>
                    <Skeleton className="h-5 w-full" />
                  </TableCell>
                </TableRow>
              ))
            ) : opportunities && opportunities.length > 0 ? (
              opportunities.map((opportunity) => (
                <TableRow key={opportunity.id}>
                  <TableCell className="font-medium">
                    {opportunity.title}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {opportunity.contact ? (
                      <Link
                        to={`/contacts/${opportunity.contact.id}`}
                        className="hover:underline"
                      >
                        {opportunity.contact.firstName}{" "}
                        {opportunity.contact.lastName}
                      </Link>
                    ) : (
                      "—"
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {stageLabel(opportunity.stage)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {opportunity.amount
                      ? currencyFormatter.format(Number(opportunity.amount))
                      : "—"}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={!isAdmin || deleteOpportunity.isPending}
                      title={
                        isAdmin
                          ? "Remover oportunidade"
                          : "Só o papel ADMIN pode remover"
                      }
                      onClick={() => handleDelete(opportunity.id)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="py-8 text-center text-muted-foreground"
                >
                  Nenhuma oportunidade cadastrada ainda.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
