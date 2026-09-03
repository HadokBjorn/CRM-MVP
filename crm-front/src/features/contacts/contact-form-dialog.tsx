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
import { useHouseholds } from "@/features/households/api"
import { useCreateContact } from "@/features/contacts/api"
import { getApiErrorMessage } from "@/lib/api-client"

const NO_HOUSEHOLD = "none"

export function ContactFormDialog() {
  const [open, setOpen] = useState(false)
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [householdId, setHouseholdId] = useState(NO_HOUSEHOLD)

  const { data: households } = useHouseholds()
  const createContact = useCreateContact()

  function resetAndClose() {
    setOpen(false)
    setFirstName("")
    setLastName("")
    setEmail("")
    setPhone("")
    setHouseholdId(NO_HOUSEHOLD)
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    createContact.mutate(
      {
        firstName,
        lastName,
        email: email || undefined,
        phone: phone || undefined,
        householdId: householdId === NO_HOUSEHOLD ? undefined : householdId,
      },
      {
        onSuccess: () => {
          toast.success("Contato criado")
          resetAndClose()
        },
        onError: (error) => {
          toast.error(
            getApiErrorMessage(error, "Não foi possível criar o contato")
          )
        },
      }
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>
        <Plus />
        Novo contato
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Novo contato</DialogTitle>
            <DialogDescription>
              Cliente ou lead do escritório.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="contact-first-name">Nome</Label>
                <Input
                  id="contact-first-name"
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="contact-last-name">Sobrenome</Label>
                <Input
                  id="contact-last-name"
                  value={lastName}
                  onChange={(event) => setLastName(event.target.value)}
                  required
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact-email">E-mail</Label>
              <Input
                id="contact-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Opcional"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact-phone">Telefone</Label>
              <Input
                id="contact-phone"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="Opcional"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact-household">Família</Label>
              <Select
                value={householdId}
                onValueChange={(value) => setHouseholdId(value ?? NO_HOUSEHOLD)}
              >
                <SelectTrigger id="contact-household" className="w-full">
                  <SelectValue>
                    {(value: string) =>
                      value === NO_HOUSEHOLD
                        ? "Nenhuma"
                        : households?.find(
                            (household) => household.id === value
                          )?.name
                    }
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={NO_HOUSEHOLD}>Nenhuma</SelectItem>
                  {households?.map((household) => (
                    <SelectItem key={household.id} value={household.id}>
                      {household.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={createContact.isPending}>
              {createContact.isPending ? "Salvando..." : "Salvar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
