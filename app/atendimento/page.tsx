"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { ResidentChat } from "@/components/resident-chat"
import { AdminConversations } from "@/components/admin-conversations"
import { useCurrentUser } from "@/components/auth-context"

export default function AtendimentoPage() {
  const currentUser = useCurrentUser()

  if (currentUser?.role !== "admin") {
    return (
      <DashboardLayout>
        <ResidentChat />
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Atendimento</h1>
          <p className="text-muted-foreground">Gerencie conversas e responda aos moradores</p>
        </div>


        <AdminConversations />
      </div>
    </DashboardLayout>
  )
}
