"use client"

import { useState, useMemo } from "react"
import { Check, Menu, Shield, Activity, Bell } from "lucide-react"

import {
  SuperAdminSidebar,
  type SuperAdminNavSection,
} from "@/components/super-admin/super-admin-sidebar"
import { OverviewTab } from "@/components/super-admin/tabs/overview-tab"
import { RbacTab } from "@/components/super-admin/tabs/rbac-tab"
import { VendorsTab } from "@/components/super-admin/tabs/vendors-tab"
import { PricingTab } from "@/components/super-admin/tabs/pricing-tab"
import { SettlementsTab } from "@/components/super-admin/tabs/settlements-tab"
import { SettingsTab } from "@/components/super-admin/tabs/settings-tab"
import { useAuth } from "@/lib/auth-context"

import type {
  PricingRule,
  SettlementTransaction,
  Store,
  UserAccount,
  Vendor,
} from "@/lib/types"

type SuperAdminDashboardProps = {
  initialUsers: UserAccount[]
  initialVendors: Vendor[]
  initialStores: Store[]
  initialPricingRules: PricingRule[]
  initialSettlements: SettlementTransaction[]
}

export function SuperAdminDashboard({
  initialUsers,
  initialVendors,
  initialStores,
  initialPricingRules,
  initialSettlements,
}: SuperAdminDashboardProps) {
  const { user } = useAuth()
  const [activeNav, setActiveNav] = useState<SuperAdminNavSection>("overview")
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const [users, setUsers] = useState<UserAccount[]>(initialUsers)
  const [vendors, setVendors] = useState<Vendor[]>(initialVendors)
  const [stores] = useState<Store[]>(initialStores)
  const [pricingRules, setPricingRules] = useState<PricingRule[]>(initialPricingRules)
  const [settlements] = useState<SettlementTransaction[]>(initialSettlements)

  const [apiScraperFreq, setApiScraperFreq] = useState("15 mins")
  const [priceBeatBonus, setPriceBeatBonus] = useState("1000")
  const [successToast, setSuccessToast] = useState<string | null>(null)

  const totalVolume = useMemo(() => vendors.reduce((acc, v) => acc + v.boughtPhones, 0), [vendors])
  const totalSettledGMV = useMemo(() => settlements.reduce((acc, s) => acc + s.amount, 0), [settlements])
  const totalCommissions = useMemo(() => settlements.reduce((acc, s) => acc + s.commission, 0), [settlements])

  function handleUserCreated(newUser: UserAccount) {
    setUsers((prev) => [newUser, ...prev])
    setSuccessToast(`User @${newUser.username} created with role ${newUser.role.toUpperCase()}`)
    setTimeout(() => setSuccessToast(null), 3500)
  }

  function toggleRule(id: string) {
    setPricingRules((prev) => prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r)))
  }

  return (
    <div className="min-h-screen bg-[#f8faf8] text-zinc-900 flex">
      {/* Fixed Responsive Sidebar */}
      <SuperAdminSidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        userCount={users.length}
        vendorCount={vendors.length}
      />

      {/* Main Content Area with Desktop Sidebar Offset */}
      <div
        className={`flex-1 min-w-0 flex flex-col transition-all duration-300 ${
          sidebarCollapsed ? "lg:pl-16" : "lg:pl-64"
        }`}
      >
        {/* Dedicated Super Admin Top Header */}
        <header className="sticky top-0 z-30 h-16 border-b border-zinc-200 bg-white/95 px-4 sm:px-8 backdrop-blur-md flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-zinc-600 hover:bg-zinc-100 transition-colors"
            >
              <Menu className="size-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
                  Root Console
                </span>
                <span className="text-zinc-300">/</span>
                <span className="text-xs font-bold text-zinc-800 capitalize">
                  {activeNav === "overview" && "Executive Overview"}
                  {activeNav === "rbac" && "RBAC & User Credentials"}
                  {activeNav === "vendors" && "Franchise & Stores"}
                  {activeNav === "pricing" && "Pricing & Scraper Engine"}
                  {activeNav === "settlements" && "Financial Ledger & Audit"}
                  {activeNav === "settings" && "Platform & Security API"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200/80 px-3 py-1 text-xs text-emerald-800 font-medium">
              <Activity className="size-3.5 text-emerald-600" />
              <span>Live Scraper: Sync Every {apiScraperFreq}</span>
            </div>

            <div className="flex items-center gap-2 pl-2 border-l border-zinc-200">
              <div className="size-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                RS
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-zinc-900 leading-tight">
                  {user?.name || "Rajesh Singhania"}
                </p>
                <p className="text-[10px] text-zinc-500 font-medium">Head of Operations</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-4 sm:p-8">
          {successToast && (
            <div className="mb-4 flex items-center gap-2 rounded-2xl bg-emerald-100 border border-emerald-300 p-3.5 text-xs font-bold text-emerald-900 shadow-xs">
              <Check className="size-4 text-emerald-700" /> {successToast}
            </div>
          )}

          {activeNav === "overview" && (
            <OverviewTab
              vendors={vendors}
              users={users}
              totalVolume={totalVolume}
              onNavigateToRbac={() => setActiveNav("rbac")}
            />
          )}

          {activeNav === "rbac" && (
            <RbacTab users={users} vendors={vendors} onUserCreated={handleUserCreated} />
          )}

          {activeNav === "vendors" && <VendorsTab vendors={vendors} stores={stores} />}

          {activeNav === "pricing" && (
            <PricingTab pricingRules={pricingRules} onToggleRule={toggleRule} />
          )}

          {activeNav === "settlements" && (
            <SettlementsTab
              settlements={settlements}
              totalSettledGMV={totalSettledGMV}
              totalCommissions={totalCommissions}
            />
          )}

          {activeNav === "settings" && (
            <SettingsTab
              apiScraperFreq={apiScraperFreq}
              onScraperFreqChange={setApiScraperFreq}
              priceBeatBonus={priceBeatBonus}
              onPriceBeatBonusChange={setPriceBeatBonus}
              onSave={() => {
                setSuccessToast("Scraper API configurations saved!")
                setTimeout(() => setSuccessToast(null), 3000)
              }}
            />
          )}
        </main>
      </div>
    </div>
  )
}
