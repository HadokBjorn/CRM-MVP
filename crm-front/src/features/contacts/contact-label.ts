import type { Contact } from "@/types/crm"

export function contactFullName(
  contact: Pick<Contact, "firstName" | "lastName">
) {
  return `${contact.firstName} ${contact.lastName}`
}
