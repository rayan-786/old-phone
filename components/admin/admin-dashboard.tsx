"use client"

import { useState, useMemo } from "react"
import { Check, Menu, Building2, Zap, Activity } from "lucide-react"

import { AdminSidebar, type OpsNavSection } from "@/components/admin/admin-sidebar"
import { DispatchTab } from "@/components/admin/tabs/dispatch-tab"
import { LeadsTab } from "@/components/admin/tabs/leads-tab"
import { StoresTab } from "@/components/admin/tabs/stores-tab"
import { AgentsTab } from "@/components/admin/tabs/agents-tab"
import { DisputesTab } from "@/components/admin/tabs/disputes-tab"
import { ReportsTab } from "@/components/admin/tabs/reports-tab"
import { useAuth } from "@/lib/auth-context"

import type {
  DisputeTicket,
  FieldAgent,
  Lead,
  LeadStatus,
  Store,
  Vendor,
  VendorNotification,
} from "@/lib/types"

type AdminDashboardProps = {
  initialLeads: Lead[]
  initialVendors: Vendor[]
  initialStores: Store[]
  initialNotifications: VendorNotification[]
  initialAgents: FieldAgent[]
  initialDisputes: DisputeTicket[]
}

const statusTone: Record<LeadStatus, string> = {
  New: "bg-amber-100 text-amber-800 border-amber-300",
  Dispatched: "bg-blue-100 text-blue-800 border-blue-300",
  "Agent Assigned": "bg-indigo-100 text-indigo-800 border-indigo-300",
  "Inspection due": "bg-purple-100 text-purple-800 border-purple-300",
  "Final quote sent": "bg-emerald-100 text-emerald-800 border-emerald-300",
  "Customer accepted": "bg-teal-100 text-teal-800 border-teal-300",
  Completed: "bg-zinc-900 text-white border-zinc-900",
  Cancelled: "bg-rose-100 text-rose-800 border-rose-300",
}

export function AdminDashboard({
  initialLeads,
  initialVendors,
  initialStores,
  initialAgents,
  initialDisputes,
}: AdminDashboardProps) {
  const { user } = useAuth()
  const [activeNav, setActiveNav] = useState<OpsNavSection>("dispatch")
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const [leads, setLeads] = useState<Lead[]>(initialLeads)
  const [vendors] = useState<Vendor[]>(initialVendors)
  const [stores] = useState<Store[]>(initialStores)
  const [agents] = useState<FieldAgent[]>(initialAgents)
  const [disputes, setDisputes] = useState<DisputeTicket[]>(initialDisputes)

  const [selectedLeadId, setSelectedLeadId] = useState<string>(initialLeads[0]?.id ?? "")
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [dispatchSuccessMsg, setDispatchSuccessMsg] = useState<string | null>(null)

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) || leads[0],
    [leads, selectedLeadId]
  )

  function handleAutoDispatch(leadId: string) {
    const target = leads.find((l) => l.id === leadId)
    if (!target) return

    const matchedStore = stores.find((s) => s.pincodes.includes(target.pickupAddress.pincode)) || stores[0]
    const matchedVendor = vendors.find((v) => v.id === matchedStore.vendorId) || vendors[0]

    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId
          ? {
              ...l,
              vendorId: matchedVendor.id,
              storeId: matchedStore.id,
              status: "Dispatched",
            }
          : l
      )
    )
    setDispatchSuccessMsg(`Order ${target.orderId} dispatched to ${matchedVendor.name} (${matchedStore.name})`)
    setTimeout(() => setDispatchSuccessMsg(null), 3500)
  }

  function handleManualAssign(leadId: string, vendorId: string) {
    const vendor = vendors.find((v) => v.id === vendorId)
    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId
          ? {
              ...l,
              vendorId,
              status: "Dispatched",
            }
          : l
      )
    )
    setDispatchSuccessMsg(`Order reassigned to ${vendor?.name}`)
    setTimeout(() => setDispatchSuccessMsg(null), 3000)
  }

  function handleResolveDispute(ticketId: string, resolution: "Resolved (Refund)" | "Rejected") {
    setDisputes((prev) =>
      prev.map((d) => (d.id === ticketId ? { ...d, status: resolution } : d))
    )
    setDispatchSuccessMsg(`Dispute ticket ${ticketId} updated to ${resolution}`)
    setTimeout(() => setDispatchSuccessMsg(null), 3000)
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-zinc-900 flex">
      {/* Fixed Responsive Sidebar */}
      <AdminSidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        pendingDispatchCount={leads.filter((l) => l.status === "New").length}
        totalLeadsCount={leads.length}
        storeCount={stores.length}
        agentCount={agents.length}
        openDisputesCount={disputes.filter((d) => d.status === "Open Review").length}
      />

      {/* Main Content Area with Desktop Sidebar Offset */}
      <div
        className={`flex-1 min-w-0 flex flex-col transition-all duration-300 ${
          sidebarCollapsed ? "lg:pl-16" : "lg:pl-64"
        }`}
      >
        {/* Dedicated Operations Admin Top Header */}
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
                <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                  Operations Dispatch
                </span>
                <span className="text-zinc-300">/</span>
                <span className="text-xs font-bold text-zinc-800 capitalize">
                  {activeNav === "dispatch" && "Live Dispatch Console"}
                  {activeNav === "leads" && "Lead Pipeline Queue"}
                  {activeNav === "stores" && "Hubs & Geofencing"}
                  {activeNav === "agents" && "Field Agent Roster"}
                  {activeNav === "disputes" && "Dispute Approvals"}
                  {activeNav === "reports" && "SLA & Performance"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200/80 px-3 py-1 text-xs text-blue-800 font-medium">
              <Zap className="size-3.5 text-blue-600" />
              <span>Smart Geofenced Auto-Routing Active</span>
            </div>

            <div className="flex items-center gap-2 pl-2 border-l border-zinc-200">
              <div className="size-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                {user?.name ? user.name.split(" ").map(n => n[0]).join("") : "VM"}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-zinc-900 leading-tight">
                  {user?.name || "Vikram Malhotra"}
                </p>
                <p className="text-[10px] text-zinc-500 font-medium">Central Ops Manager</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-4 sm:p-8">
          {dispatchSuccessMsg && (
            <div className="mb-4 flex items-center gap-2 rounded-2xl bg-blue-100 border border-blue-300 p-3.5 text-xs font-bold text-blue-900 shadow-xs">
              <Check className="size-4 text-blue-700" /> {dispatchSuccessMsg}
            </div>
          )}

          {activeNav === "dispatch" && (
            <DispatchTab
              leads={leads}
              vendors={vendors}
              stores={stores}
              selectedLead={selectedLead}
              onSelectLead={setSelectedLeadId}
              onAutoDispatch={handleAutoDispatch}
              onManualAssign={handleManualAssign}
              statusTone={statusTone}
            />
          )}

          {activeNav === "leads" && (
            <LeadsTab
              leads={leads}
              vendors={vendors}
              search={search}
              onSearchChange={setSearch}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              onInspectLead={(id) => {
                setSelectedLeadId(id)
                setActiveNav("dispatch")
              }}
              statusTone={statusTone}
            />
          )}

          {activeNav === "stores" && <StoresTab stores={stores} vendors={vendors} />}

          {activeNav === "agents" && <AgentsTab agents={agents} stores={stores} />}

          {activeNav === "disputes" && (
            <DisputesTab disputes={disputes} onResolveDispute={handleResolveDispute} />
          )}

          {activeNav === "reports" && <ReportsTab />}
        </main>
      </div>
    </div>
  )
}
