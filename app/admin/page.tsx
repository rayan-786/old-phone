"use client"

import { useAuth } from "@/lib/auth-context"
import { AdminDashboard } from "@/components/admin/admin-dashboard"
import { RbacGatewayLogin } from "@/components/auth/rbac-gateway-login"
import {
  mockLeads,
  mockNotifications,
  mockStores,
  mockVendors,
  mockFieldAgents,
  mockDisputes,
} from "@/lib/operations"

export default function AdminPage() {
  const { role } = useAuth()

  if (role !== "admin") {
    return <RbacGatewayLogin />
  }

  return (
    <AdminDashboard
      initialLeads={mockLeads}
      initialVendors={mockVendors}
      initialStores={mockStores}
      initialNotifications={mockNotifications}
      initialAgents={mockFieldAgents}
      initialDisputes={mockDisputes}
    />
  )
}
