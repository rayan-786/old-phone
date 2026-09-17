"use client"

import { useState, useMemo } from "react"
import { Menu, Zap } from "lucide-react"

import {
  VendorSidebar,
  type VendorNavSection,
} from "@/components/vendor/vendor-sidebar"
import { DashboardTab } from "@/components/vendor/tabs/dashboard-tab"
import { PickupsTab } from "@/components/vendor/tabs/pickups-tab"
import { InspectionTab } from "@/components/vendor/tabs/inspection-tab"
import { AgentsTab } from "@/components/vendor/tabs/agents-tab"
import { InventoryTab } from "@/components/vendor/tabs/inventory-tab"
import { PayoutsTab } from "@/components/vendor/tabs/payouts-tab"
import { useAuth } from "@/lib/auth-context"

import type {
  FieldAgent,
  Lead,
  PhysicalDefect,
  Store,
  StoreInventory,
  Vendor,
  VendorNotification,
} from "@/lib/types"

type VendorDashboardProps = {
  initialLeads: Lead[]
  vendor: Vendor
  stores: Store[]
  notifications: VendorNotification[]
  initialAgents: FieldAgent[]
  initialInventory: StoreInventory[]
}

export function VendorDashboard({
  initialLeads,
  vendor,
  stores,
  notifications,
  initialAgents,
  initialInventory,
}: VendorDashboardProps) {
  const { user } = useAuth()
  const [activeNav, setActiveNav] = useState<VendorNavSection>("inspection")
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const [leads, setLeads] = useState<Lead[]>(initialLeads)
  const [selectedLeadId, setSelectedLeadId] = useState<string>(initialLeads[0]?.id ?? "")
  const [agents, setAgents] = useState<FieldAgent[]>(initialAgents)
  const [inventory, setInventory] = useState<StoreInventory[]>(initialInventory)

  // Physical defect inspection checklist
  const [defects, setDefects] = useState<PhysicalDefect[]>([
    {
      id: "dent",
      name: "Dent or frame impact marks",
      deduction: 800,
      detected: true, // Default checked as in user's prompt
      notes: "Small dent detected on bottom aluminum bezel",
    },
    {
      id: "screen_scratch",
      name: "Screen hairline scratches (visible in glare)",
      deduction: 1200,
      detected: false,
    },
    {
      id: "battery_health",
      name: "Battery health below 80%",
      deduction: 900,
      detected: false,
    },
    {
      id: "missing_bill",
      name: "Missing original tax invoice",
      deduction: 500,
      detected: false,
    },
    {
      id: "missing_box",
      name: "Missing original packaging box",
      deduction: 300,
      detected: true,
    },
  ])

  // Photo evidence state
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([
    "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=400&q=80",
  ])
  const [isCapturingPhoto, setIsCapturingPhoto] = useState(false)
  const [agentNotes, setAgentNotes] = useState(
    "Inspected on site at Saket. Bezel dent and missing box confirmed with customer."
  )
  const [submittedQuote, setSubmittedQuote] = useState(false)

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) || leads[0],
    [leads, selectedLeadId]
  )

  const totalDeduction = useMemo(() => {
    return defects.filter((d) => d.detected).reduce((sum, d) => sum + d.deduction, 0)
  }, [defects])

  const finalCalculatedOffer = useMemo(() => {
    return Math.max(selectedLead.initialQuote - totalDeduction, 1000)
  }, [selectedLead.initialQuote, totalDeduction])

  function toggleDefect(id: string) {
    setDefects((prev) =>
      prev.map((d) => (d.id === id ? { ...d, detected: !d.detected } : d))
    )
    setSubmittedQuote(false)
  }

  function handleAddPhoto() {
    setIsCapturingPhoto(true)
    setTimeout(() => {
      setUploadedPhotos((prev) => [
        ...prev,
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80",
      ])
      setIsCapturingPhoto(false)
    }, 600)
  }

  function handleSubmitFinalQuote() {
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === selectedLead.id
          ? {
              ...lead,
              finalQuote: finalCalculatedOffer,
              deductions: totalDeduction,
              status: "Final quote sent",
              inspectionReport: {
                defects,
                photos: uploadedPhotos,
                agentNotes,
                inspectedAt: "Today, Just now",
              },
            }
          : lead
      )
    )
    setSubmittedQuote(true)
  }

  return (
    <div className="min-h-screen bg-[#f8faf8] text-zinc-900 flex">
      {/* Fixed Responsive Vendor Sidebar */}
      <VendorSidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        vendorName={vendor.name}
        vendorCity={vendor.city}
        pickupCount={leads.length}
        agentCount={agents.length}
        inventoryCount={inventory.length}
      />

      {/* Main Content Area with Desktop Sidebar Offset */}
      <div
        className={`flex-1 min-w-0 flex flex-col transition-all duration-300 ${
          sidebarCollapsed ? "lg:pl-16" : "lg:pl-64"
        }`}
      >
        {/* Dedicated Vendor Hub Top Bar */}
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
                  Vendor Partner Hub
                </span>
                <span className="text-zinc-300">/</span>
                <span className="text-xs font-bold text-zinc-800 capitalize">
                  {activeNav === "dashboard" && "Hub Operations Overview"}
                  {activeNav === "pickups" && "Assigned Pickups Queue"}
                  {activeNav === "inspection" && "Doorstep Physical Check"}
                  {activeNav === "agents" && "Store Field Executives"}
                  {activeNav === "inventory" && "Vault Stock & Inventory"}
                  {activeNav === "payouts" && "Wallet & Instant Payouts"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200/80 px-3 py-1 text-xs text-emerald-800 font-medium">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{vendor.name} · {vendor.city} Hub</span>
            </div>

            <div className="flex items-center gap-2 pl-2 border-l border-zinc-200">
              <div className="size-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                {user?.name ? user.name.split(" ").map(n => n[0]).join("") : "VP"}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-zinc-900 leading-tight">
                  {user?.name || "Partner Representative"}
                </p>
                <p className="text-[10px] text-zinc-500 leading-tight">
                  Authorized Franchise
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Content Tabs */}
        <main className="flex-1 min-w-0 p-4 sm:p-8">
          {activeNav === "dashboard" && (
            <DashboardTab
              vendor={vendor}
              leads={leads}
              agents={agents}
              onNavigateTo={(section) => setActiveNav(section)}
            />
          )}

          {activeNav === "pickups" && (
            <PickupsTab
              leads={leads}
              onSelectLeadForInspection={(id) => {
                setSelectedLeadId(id)
                setActiveNav("inspection")
              }}
            />
          )}

          {activeNav === "inspection" && (
            <InspectionTab
              leads={leads}
              selectedLead={selectedLead}
              onSelectLead={(id) => {
                setSelectedLeadId(id)
                setSubmittedQuote(false)
              }}
              defects={defects}
              onToggleDefect={toggleDefect}
              uploadedPhotos={uploadedPhotos}
              onAddPhoto={handleAddPhoto}
              isCapturingPhoto={isCapturingPhoto}
              agentNotes={agentNotes}
              onAgentNotesChange={setAgentNotes}
              totalDeduction={totalDeduction}
              finalCalculatedOffer={finalCalculatedOffer}
              onSubmitQuote={handleSubmitFinalQuote}
              submittedQuote={submittedQuote}
            />
          )}

          {activeNav === "agents" && <AgentsTab agents={agents} />}

          {activeNav === "inventory" && <InventoryTab inventory={inventory} />}

          {activeNav === "payouts" && <PayoutsTab />}
        </main>
      </div>
    </div>
  )
}
