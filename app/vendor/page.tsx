"use client"

import { useAuth } from "@/lib/auth-context"
import { VendorDashboard } from "@/components/vendor/vendor-dashboard"
import { RbacGatewayLogin } from "@/components/auth/rbac-gateway-login"
import {
  mockLeads,
  mockNotifications,
  mockStores,
  mockVendors,
  mockFieldAgents,
  mockInventory,
} from "@/lib/operations"

export default function VendorPage() {
  const { role, user } = useAuth()

  if (role !== "vendor") {
    return <RbacGatewayLogin />
  }

  const activeVendor =
    mockVendors.find((v) => v.id === user?.vendorId) || mockVendors[0]

  return (
    <VendorDashboard
      initialLeads={mockLeads}
      vendor={activeVendor}
      stores={mockStores}
      notifications={mockNotifications}
      initialAgents={mockFieldAgents}
      initialInventory={mockInventory}
    />
  )
}
