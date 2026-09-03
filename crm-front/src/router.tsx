import { createBrowserRouter } from "react-router-dom"
import { AppLayout } from "@/components/layout/app-layout"
import { DashboardPage } from "@/features/dashboard/dashboard-page"
import { HouseholdsPage } from "@/features/households/households-page"
import { ContactsPage } from "@/features/contacts/contacts-page"
import { ContactDetailPage } from "@/features/contacts/contact-detail-page"
import { OpportunitiesPage } from "@/features/opportunities/opportunities-page"
import { TasksPage } from "@/features/tasks/tasks-page"

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <DashboardPage /> },
      { path: "/households", element: <HouseholdsPage /> },
      { path: "/contacts", element: <ContactsPage /> },
      { path: "/contacts/:id", element: <ContactDetailPage /> },
      { path: "/opportunities", element: <OpportunitiesPage /> },
      { path: "/tasks", element: <TasksPage /> },
    ],
  },
])
