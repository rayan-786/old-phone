"use client"

import {
  Activity,
  AlertTriangle,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  MapPinned,
  Truck,
  Zap,
  LogOut,
  Building2,
  X,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export type OpsNavSection =
  | "dispatch"
  | "leads"
  | "stores"
  | "agents"
  | "disputes"
  | "reports"

type AdminSidebarProps = {
  activeNav: OpsNavSection
  onSelectNav: (section: OpsNavSection) => void
  collapsed: boolean
  onToggleCollapse: () => void
  mobileOpen: boolean
  onCloseMobile: () => void
  pendingDispatchCount: number
  totalLeadsCount: number
  storeCount: number
  agentCount: number
  openDisputesCount: number
}

export function AdminSidebar({
  activeNav,
  onSelectNav,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  pendingDispatchCount,
  totalLeadsCount,
  storeCount,
  agentCount,
  openDisputesCount,
}: AdminSidebarProps) {
  const { user, logout } = useAuth()

  const navLinks = [
    { id: "dispatch", label: "Live Dispatch Console", icon: Zap, badge: pendingDispatchCount },
    { id: "leads", label: "Lead Pipeline Queue", icon: Activity, badge: totalLeadsCount },
    { id: "stores", label: "Hubs & Geofencing", icon: MapPinned, badge: storeCount },
    { id: "agents", label: "Field Agent Roster", icon: Truck, badge: agentCount },
    { id: "disputes", label: "Dispute Approvals", icon: AlertTriangle, badge: openDisputesCount },
    { id: "reports", label: "SLA & Daily Volume", icon: BarChart3 },
  ]

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#071322] text-white border-r border-blue-950/40">
      {/* Header */}
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
        {!collapsed ? (
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-xl bg-blue-600 text-white font-black text-xs shadow-sm">
              OA
            </div>
            <div>
              <p className="font-extrabold text-sm tracking-tight text-white leading-none">
                Operations
              </p>
              <p className="text-[10px] text-blue-400 font-semibold tracking-wider uppercase mt-1">
                Central Dispatch
              </p>
            </div>
          </div>
        ) : (
          <div className="mx-auto flex size-8 items-center justify-center rounded-xl bg-blue-600 text-white font-black text-xs">
            OA
          </div>
        )}
        <button
          type="button"
          onClick={onToggleCollapse}
          className="hidden lg:flex rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
          title="Toggle Sidebar"
        >
          {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
        >
          <X className="size-5" />
        </button>
      </div>

      {/* Navigation items */}
      <div className="flex-1 space-y-1 p-3 overflow-y-auto">
        {!collapsed && (
          <p className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-blue-400/60">
            Dispatch Station
          </p>
        )}
        {navLinks.map((item) => {
          const Icon = item.icon
          const isSelected = activeNav === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectNav(item.id as OpsNavSection)
                onCloseMobile()
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all ${
                isSelected
                  ? "bg-blue-600 text-white shadow-md font-bold"
                  : "text-zinc-300 hover:bg-white/10 hover:text-white"
              }`}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="size-4 shrink-0" />
              {!collapsed && (
                <span className="flex flex-1 items-center justify-between text-left">
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        isSelected ? "bg-white/20 text-white" : "bg-blue-950 text-blue-300 border border-blue-800/60"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 p-3 space-y-2">
        {!collapsed ? (
          <>
            <div className="flex items-center gap-2.5 rounded-xl bg-white/5 p-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-300 font-bold text-xs">
                <Building2 className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-white">
                  {user?.name || "Vikram Malhotra"}
                </p>
                <p className="truncate text-[10px] text-blue-300 font-medium">Ops Manager</p>
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-red-300 px-3 py-2 text-xs font-bold transition-colors"
            >
              <LogOut className="size-3.5" /> Sign Out
            </button>
          </>
        ) : (
          <div className="space-y-2">
            <div className="mx-auto flex size-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-300 font-bold text-xs">
              <Building2 className="size-4" />
            </div>
            <button
              type="button"
              onClick={logout}
              className="mx-auto flex size-8 items-center justify-center rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300"
              title="Sign Out"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <>
      <aside
        className={`hidden lg:block fixed inset-y-0 left-0 z-40 h-screen transition-all duration-300 ${
          collapsed ? "w-16" : "w-64"
        }`}
      >
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs animate-in fade-in"
            onClick={onCloseMobile}
          />
          <aside className="relative w-64 h-full z-50 animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  )
}
