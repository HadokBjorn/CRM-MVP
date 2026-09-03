import { ShieldCheck } from "lucide-react"
import { useDevRole } from "@/hooks/use-dev-role"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Role } from "@/types/crm"

/**
 * Alterna o header `x-dev-role` enviado em toda requisição (ver
 * src/lib/dev-role.ts). Sem Keycloak integrado ainda, é assim que se testa
 * a autorização (RolesGuard) do crm-api pela UI — ex.: excluir um registro
 * só funciona com o papel ADMIN.
 */
export function DevRoleSwitcher() {
  const { role, setRole } = useDevRole()

  return (
    <div className="flex flex-col gap-1.5 px-2 py-1.5 group-data-[collapsible=icon]:hidden">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <ShieldCheck className="size-3.5" />
        <span>Papel de dev (stub)</span>
      </div>
      <Select value={role} onValueChange={(value) => setRole(value as Role)}>
        <SelectTrigger size="sm" className="w-full">
          <SelectValue>
            {(value: Role) => (value === "ADMIN" ? "Admin" : "Advisor")}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="ADVISOR">Advisor</SelectItem>
          <SelectItem value="ADMIN">Admin</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
