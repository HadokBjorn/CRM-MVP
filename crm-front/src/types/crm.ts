// Espelha os enums e entidades do backend (crm-api/prisma/schema.prisma).
// Mantenha em sincronia manualmente até existir um gerador de tipos compartilhado.

export type Role = "ADMIN" | "ADVISOR"

export type OpportunityStage =
  "PROSPECTING" | "QUALIFICATION" | "PROPOSAL" | "NEGOTIATION" | "WON" | "LOST"

export type ActivityType = "NOTE" | "CALL" | "EMAIL" | "MEETING"

export type TaskStatus = "PENDING" | "IN_PROGRESS" | "DONE" | "CANCELLED"

export type TaskPriority = "LOW" | "MEDIUM" | "HIGH"

export interface Household {
  id: string
  name: string
  notes: string | null
  createdAt: string
  updatedAt: string
  accountId: string
  contacts?: Contact[]
}

export interface Contact {
  id: string
  firstName: string
  lastName: string
  email: string | null
  phone: string | null
  createdAt: string
  updatedAt: string
  accountId: string
  householdId: string | null
  household?: Household | null
  activities?: Activity[]
  opportunities?: Opportunity[]
  tasks?: Task[]
}

export interface Activity {
  id: string
  type: ActivityType
  content: string
  createdAt: string
  updatedAt: string
  accountId: string
  contactId: string
  authorId: string | null
  author?: { id: string; name: string } | null
}

export interface Opportunity {
  id: string
  title: string
  amount: string | null
  stage: OpportunityStage
  closeDate: string | null
  createdAt: string
  updatedAt: string
  accountId: string
  contactId: string
  ownerId: string | null
  contact?: Pick<Contact, "id" | "firstName" | "lastName">
  owner?: { id: string; name: string } | null
  tasks?: Task[]
}

export interface Task {
  id: string
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority
  dueDate: string | null
  createdAt: string
  updatedAt: string
  accountId: string
  assigneeId: string | null
  contactId: string | null
  opportunityId: string | null
  assignee?: { id: string; name: string } | null
  contact?: Pick<Contact, "id" | "firstName" | "lastName"> | null
  opportunity?: Pick<Opportunity, "id" | "title"> | null
}
