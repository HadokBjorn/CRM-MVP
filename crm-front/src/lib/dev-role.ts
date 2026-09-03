import type { Role } from "@/types/crm"

/**
 * STUB — espelha o AuthGuard stub do crm-api (src/common/auth/auth.guard.ts).
 * Sem Keycloak integrado ainda, o backend aceita qualquer request e lê o
 * papel do header `x-dev-role`. Guardamos o papel escolhido aqui (persistido
 * em localStorage) e o api-client injeta o header em toda requisição.
 *
 * Quando o Keycloak entrar: trocar isso por um provider real de sessão
 * (token OIDC) — nenhuma tela/hook que consome `useDevRole()` precisa mudar
 * de formato, só a origem do valor.
 */
const STORAGE_KEY = "crm-box:dev-role"
const DEFAULT_ROLE: Role = "ADVISOR"

let currentRole: Role = readStoredRole()

const listeners = new Set<() => void>()

function readStoredRole(): Role {
  if (typeof window === "undefined") return DEFAULT_ROLE
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return stored === "ADMIN" || stored === "ADVISOR" ? stored : DEFAULT_ROLE
}

export function getDevRole(): Role {
  return currentRole
}

export function setDevRole(role: Role) {
  currentRole = role
  window.localStorage.setItem(STORAGE_KEY, role)
  listeners.forEach((listener) => listener())
}

export function subscribeDevRole(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
