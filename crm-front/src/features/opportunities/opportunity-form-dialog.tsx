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
import { useContacts } from "@/features/contacts/api"
import { contactFullName } from "@/features/contacts/contact-label"
import { useCreateOpportunity } from "@/features/opportunities/api"
import { OPPORTUNITY_STAGES, stageLabel } from "@/features/opportunities/stage"
import { getApiErrorMessage } from "@/lib/api-client"
import type { OpportunityStage } from "@/types/crm"

export function OpportunityFormDialog() {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [contactId, setContactId] = useState("")
  const [amount, setAmount] = useState("")
  const [stage, setStage] = useState<OpportunityStage>("PROSPECTING")

  const { data: contacts } = useContacts()
  const createOpportunity = useCreateOpportunity()

  function resetAndClose() {
    setOpen(false)
    setTitle("")
    setContactId("")
    setAmount("")
    setStage("PROSPECTING")
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!contactId) {
      toast.error("Selecione um contato")
      return
    }
    createOpportunity.mutate(
      {
        title,
        contactId,
        stage,
        amount: amount ? Number(amount) : undefined,
      },
      {
        onSuccess: () => {
          toast.success("Oportunidade criada")
          resetAndClose()
        },
        onError: (error) => {
          toast.error(
            getApiErrorMessage(error, "Não foi possível criar a oportunidade")
          )
        },
      }
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>
        <Plus />
        Nova oportunidade
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Nova oportunidade</DialogTitle>
            <DialogDescription>
              Negócio no pipeline comercial.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="opportunity-title">Título</Label>
              <Input
                id="opportunity-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Plano de aposentadoria"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="opportunity-contact">Contato</Label>
              <Select
                value={contactId}
                onValueChange={(value) => setContactId(value ?? "")}
              >
                <SelectTrigger id="opportunity-contact" className="w-full">
                  <SelectValue placeholder="Selecione um contato">
                    {(value: string) => {
                      const contact = contacts?.find(
                        (item) => item.id === value
                      )
                      return contact ? contactFullName(contact) : null
                    }}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {contacts?.map((contact) => (
                    <SelectItem key={contact.id} value={contact.id}>
                      {contact.firstName} {contact.lastName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="opportunity-amount">Valor (R$)</Label>
                <Input
                  id="opportunity-amount"
                  type="number"
                  min={0}
                  step="0.01"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="Opcional"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="opportunity-stage">Estágio</Label>
                <Select
                  value={stage}
                  onValueChange={(value) => setStage(value as OpportunityStage)}
                >
                  <SelectTrigger id="opportunity-stage" className="w-full">
                    <SelectValue>
                      {(value: OpportunityStage) => stageLabel(value)}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {OPPORTUNITY_STAGES.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={createOpportunity.isPending}>
              {createOpportunity.isPending ? "Salvando..." : "Salvar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
