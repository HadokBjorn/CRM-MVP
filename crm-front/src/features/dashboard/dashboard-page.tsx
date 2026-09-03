import { Building2, ListTodo, TrendingUp, Users } from "lucide-react"
import { Link } from "react-router-dom"
import { PageHeader } from "@/components/page-header"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useHealth } from "@/features/dashboard/api"
import { useHouseholds } from "@/features/households/api"
import { useContacts } from "@/features/contacts/api"
import { useOpportunities } from "@/features/opportunities/api"
import { useTasks } from "@/features/tasks/api"

const CARDS = [
  { title: "Contatos", href: "/contacts", icon: Users },
  { title: "Famílias", href: "/households", icon: Building2 },
  { title: "Oportunidades", href: "/opportunities", icon: TrendingUp },
  { title: "Tarefas", href: "/tasks", icon: ListTodo },
] as const

export function DashboardPage() {
  const health = useHealth()
  const households = useHouseholds()
  const contacts = useContacts()
  const opportunities = useOpportunities()
  const tasks = useTasks()

  const counts: Record<(typeof CARDS)[number]["title"], number | undefined> = {
    Contatos: contacts.data?.length,
    Famílias: households.data?.length,
    Oportunidades: opportunities.data?.length,
    Tarefas: tasks.data?.length,
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Dashboard"
        description="Visão geral do escritório."
        action={
          <Badge
            variant={health.data?.status === "ok" ? "default" : "destructive"}
          >
            {health.isLoading
              ? "verificando API..."
              : health.data?.status === "ok"
                ? "API e banco conectados"
                : "API indisponível"}
          </Badge>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CARDS.map((card) => (
          <Link key={card.href} to={card.href}>
            <Card className="transition-colors hover:bg-accent/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {card.title}
                </CardTitle>
                <card.icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                {counts[card.title] === undefined ? (
                  <Skeleton className="h-8 w-12" />
                ) : (
                  <div className="text-2xl font-bold">{counts[card.title]}</div>
                )}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
