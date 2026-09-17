"use client"

import { useAuth } from "@/lib/auth-context"
import { SuperAdminDashboard } from "@/components/super-admin/super-admin-dashboard"
import { SuperAdminLogin } from "@/components/auth/super-admin-login"
import {
  mockUsers,
  mockVendors,
  mockStores,
  mockPricingRules,
  mockSettlements,
} from "@/lib/operations"

export default function SuperAdminPage() {
  const { role } = useAuth()

  if (role !== "super-admin") {
    return <SuperAdminLogin />
  }

  return (
    <SuperAdminDashboard
      initialUsers={mockUsers}
      initialVendors={mockVendors}
      initialStores={mockStores}
      initialPricingRules={mockPricingRules}
      initialSettlements={mockSettlements}
    />
  )
}
