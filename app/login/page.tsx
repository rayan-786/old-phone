"use client"

import { useState } from "react"
import { ShieldAlert, Building2, Smartphone, ShieldCheck } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { SuperAdminLogin } from "@/components/auth/super-admin-login"
import { RbacGatewayLogin } from "@/components/auth/rbac-gateway-login"
import { CustomerLoginModal } from "@/components/auth/customer-login-modal"
import { useRouter } from "next/navigation"

export default function UniversalLoginPage() {
  const [activeTab, setActiveTab] = useState<"ops-vendor" | "super-admin" | "customer">("ops-vendor")
  const [customerModalOpen, setCustomerModalOpen] = useState(false)
  const router = useRouter()

  return (
    <div className="min-h-screen bg-zinc-950 text-white pb-12">
      {/* Tab Switcher for all portal logins */}
      <div className="mx-auto max-w-lg pt-6 px-4">
        <div className="flex rounded-2xl bg-zinc-900 p-1.5 border border-zinc-800 shadow-lg">
          <button
            onClick={() => setActiveTab("ops-vendor")}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
              activeTab === "ops-vendor"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Building2 className="size-3.5" />
            Admin & Vendor (:4000)
          </button>

          <button
            onClick={() => setActiveTab("super-admin")}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
              activeTab === "super-admin"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <ShieldAlert className="size-3.5" />
            Super Admin (:3000)
          </button>

          <button
            onClick={() => {
              setActiveTab("customer")
              setCustomerModalOpen(true)
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
              activeTab === "customer"
                ? "bg-zinc-700 text-white shadow-sm"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Smartphone className="size-3.5" />
            User / Customer (:3005)
          </button>
        </div>
      </div>

      <div className="mt-4">
        {activeTab === "ops-vendor" && (
          <RbacGatewayLogin
            onSuccess={() => {
              // Redirect handled by session
            }}
          />
        )}

        {activeTab === "super-admin" && (
          <SuperAdminLogin
            onSuccess={() => {
              router.push("/super-admin")
            }}
          />
        )}

        {activeTab === "customer" && (
          <div className="text-center py-20">
            <CustomerLoginModal
              isOpen={customerModalOpen}
              onClose={() => {
                setCustomerModalOpen(false)
                router.push("/")
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
