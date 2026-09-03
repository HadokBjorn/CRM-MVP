import { useSyncExternalStore } from "react"
import { getDevRole, setDevRole, subscribeDevRole } from "@/lib/dev-role"

/** Hook reativo em torno do stub de papel de dev — ver src/lib/dev-role.ts. */
export function useDevRole() {
  const role = useSyncExternalStore(subscribeDevRole, getDevRole)
  return { role, setRole: setDevRole }
}
