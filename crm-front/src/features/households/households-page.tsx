import { Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Link } from "react-router-dom"
import { PageHeader } from "@/components/page-header"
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
import { useDeleteHousehold, useHouseholds } from "@/features/households/api"
import { HouseholdFormDialog } from "@/features/households/household-form-dialog"

export function HouseholdsPage() {
  const { data: households, isLoading } = useHouseholds()
  const deleteHousehold = useDeleteHousehold()
  const { role } = useDevRole()
  const isAdmin = role === "ADMIN"

  function handleDelete(id: string) {
    deleteHousehold.mutate(id, {
      onSuccess: () => toast.success("Família removida"),
      onError: (error) =>
        toast.error(
          getApiErrorMessage(error, "Não foi possível remover a família")
        ),
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Famílias"
        description="Núcleos familiares — o diferencial do domínio financeiro."
        action={<HouseholdFormDialog />}
      />

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Notas</TableHead>
              <TableHead className="w-1">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 3 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell colSpan={3}>
                    <Skeleton className="h-5 w-full" />
                  </TableCell>
                </TableRow>
              ))
            ) : households && households.length > 0 ? (
              households.map((household) => (
                <TableRow key={household.id}>
                  <TableCell className="font-medium">
                    <Link
                      to={`/contacts?householdId=${household.id}`}
                      className="hover:underline"
                    >
                      {household.name}
                    </Link>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {household.notes || "—"}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={!isAdmin || deleteHousehold.isPending}
                      title={
                        isAdmin
                          ? "Remover família"
                          : "Só o papel ADMIN pode remover"
                      }
                      onClick={() => handleDelete(household.id)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="py-8 text-center text-muted-foreground"
                >
                  Nenhuma família cadastrada ainda.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
