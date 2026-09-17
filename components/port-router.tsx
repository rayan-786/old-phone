"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { CustomerPortal } from "@/components/customer/customer-portal"
import { SuperAdminDashboard } from "@/components/super-admin/super-admin-dashboard"
import { AdminDashboard } from "@/components/admin/admin-dashboard"
import { VendorDashboard } from "@/components/vendor/vendor-dashboard"
import { SuperAdminLogin } from "@/components/auth/super-admin-login"
import { RbacGatewayLogin } from "@/components/auth/rbac-gateway-login"
import {
  mockUsers,
  mockVendors,
  mockStores,
  mockPricingRules,
  mockSettlements,
  mockLeads,
  mockNotifications,
  mockFieldAgents,
  mockDisputes,
  mockInventory,
} from "@/lib/operations"

export function PortRouter() {
  const { user, role } = useAuth()
  const [activePort, setActivePort] = useState<string>("default")
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    if (typeof window !== "undefined") {
      const port = window.location.port
      setActivePort(port || "default")
    }
  }, [])

  if (!isMounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fcfdfc]">
        <div className="size-8 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
      </div>
    )
  }

  // ==========================================
  // PORT 3000: SUPER ADMIN (Executive Console)
  // ==========================================
  if (activePort === "3000") {
    if (role === "super-admin") {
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
    return <SuperAdminLogin />
  }

  // ==========================================
  // PORT 4000: OPERATIONS ADMIN & VENDOR (Single RBAC Gateway)
  // ==========================================
  if (activePort === "4000") {
    // If logged in as Operations Admin -> Route to Admin Dashboard
    if (role === "admin") {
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

    // If logged in as Vendor Partner -> Route to Vendor Hub
    if (role === "vendor") {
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

    // Single unified RBAC login page
    return <RbacGatewayLogin />
  }

  // ==========================================
  // PORT 3005 (or default): CUSTOMER PORTAL
  // ==========================================
  return <CustomerPortal />
}

