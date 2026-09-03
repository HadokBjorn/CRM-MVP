import { useState } from "react"
import { Search, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Link, useSearchParams } from "react-router-dom"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import { useContacts, useDeleteContact } from "@/features/contacts/api"
import { ContactFormDialog } from "@/features/contacts/contact-form-dialog"

export function ContactsPage() {
  const [searchParams] = useSearchParams()
  const householdId = searchParams.get("householdId") ?? undefined
  const [search, setSearch] = useState("")

  const { data: contacts, isLoading } = useContacts({ search, householdId })
  const deleteContact = useDeleteContact()
  const { role } = useDevRole()
  const isAdmin = role === "ADMIN"

  function handleDelete(id: string) {
    deleteContact.mutate(id, {
      onSuccess: () => toast.success("Contato removido"),
      onError: (error) =>
        toast.error(
          getApiErrorMessage(error, "Não foi possível remover o contato")
        ),
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Contatos"
        description="Clientes e leads do escritório."
        action={<ContactFormDialog />}
      />

      <div className="relative max-w-sm">
        <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar por nome ou e-mail..."
          className="pl-8"
        />
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>E-mail</TableHead>
              <TableHead>Telefone</TableHead>
              <TableHead>Família</TableHead>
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
            ) : contacts && contacts.length > 0 ? (
              contacts.map((contact) => (
                <TableRow key={contact.id}>
                  <TableCell className="font-medium">
                    <Link
                      to={`/contacts/${contact.id}`}
                      className="hover:underline"
                    >
                      {contact.firstName} {contact.lastName}
                    </Link>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {contact.email || "—"}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {contact.phone || "—"}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {contact.household?.name || "—"}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={!isAdmin || deleteContact.isPending}
                      title={
                        isAdmin
                          ? "Remover contato"
                          : "Só o papel ADMIN pode remover"
                      }
                      onClick={() => handleDelete(contact.id)}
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
                  Nenhum contato encontrado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
