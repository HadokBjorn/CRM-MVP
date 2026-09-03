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
import { Textarea } from "@/components/ui/textarea"
import { useCreateHousehold } from "@/features/households/api"
import { getApiErrorMessage } from "@/lib/api-client"

export function HouseholdFormDialog() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [notes, setNotes] = useState("")
  const createHousehold = useCreateHousehold()

  function resetAndClose() {
    setOpen(false)
    setName("")
    setNotes("")
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    createHousehold.mutate(
      { name, notes: notes || undefined },
      {
        onSuccess: () => {
          toast.success("Família criada")
          resetAndClose()
        },
        onError: (error) => {
          toast.error(
            getApiErrorMessage(error, "Não foi possível criar a família")
          )
        },
      }
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>
        <Plus />
        Nova família
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Nova família</DialogTitle>
            <DialogDescription>
              Agrupa contatos que fazem parte do mesmo núcleo familiar.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="household-name">Nome</Label>
              <Input
                id="household-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Família Silva"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="household-notes">Notas</Label>
              <Textarea
                id="household-notes"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Opcional"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={createHousehold.isPending}>
              {createHousehold.isPending ? "Salvando..." : "Salvar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
