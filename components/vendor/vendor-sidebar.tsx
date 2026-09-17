"use client"

import {
  Archive,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  LogOut,
  PackageCheck,
  Store as StoreIcon,
  Users,
  Wallet,
  X,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export type VendorNavSection =
  | "dashboard"
  | "pickups"
  | "inspection"
  | "agents"
  | "inventory"
  | "payouts"

type VendorSidebarProps = {
  activeNav: VendorNavSection
  onSelectNav: (section: VendorNavSection) => void
  collapsed: boolean
  onToggleCollapse: () => void
  vendorName: string
  vendorCity: string
  pickupCount: number
  agentCount: number
  inventoryCount: number
  mobileOpen?: boolean
  onCloseMobile?: () => void
}

export function VendorSidebar({
  activeNav,
  onSelectNav,
  collapsed,
  onToggleCollapse,
  vendorName,
  vendorCity,
  pickupCount,
  agentCount,
  inventoryCount,
  mobileOpen = false,
  onCloseMobile,
}: VendorSidebarProps) {
  const { user, logout } = useAuth()

  const navLinks = [
    { id: "dashboard", label: "Hub Operations Overview", icon: StoreIcon },
    { id: "pickups", label: "Assigned Pickups Queue", icon: PackageCheck, badge: pickupCount },
    { id: "inspection", label: "Doorstep Physical Check", icon: ClipboardCheck },
    { id: "agents", label: "Store Field Executives", icon: Users, badge: agentCount },
    { id: "inventory", label: "Vault Stock & Inventory", icon: Archive, badge: inventoryCount },
    { id: "payouts", label: "Wallet & Instant Payouts", icon: Wallet },
  ]

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#071f15] text-white">
      {/* Brand & Store Header */}
      <div className="flex h-16 items-center justify-between border-b border-emerald-900/60 px-4">
        {!collapsed ? (
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-xl bg-emerald-500 text-zinc-950 font-black text-xs shadow-md shadow-emerald-500/20">
              VP
            </div>
            <div className="min-w-0">
              <p className="truncate font-extrabold text-sm tracking-tight text-white">{vendorName}</p>
              <p className="text-[10px] text-emerald-400 font-semibold">{vendorCity} Hub</p>
            </div>
          </div>
        ) : (
          <div className="mx-auto flex size-8 items-center justify-center rounded-xl bg-emerald-500 text-zinc-950 font-black text-xs">
            VP
          </div>
        )}
        <button
          type="button"
          onClick={onToggleCollapse}
          className="hidden lg:flex rounded-lg p-1.5 text-zinc-400 hover:bg-emerald-900/40 hover:text-white transition-colors"
          title="Toggle Sidebar"
        >
          {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
        </button>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden rounded-lg p-1.5 text-zinc-400 hover:bg-emerald-900/40 hover:text-white"
          >
            <X className="size-5" />
          </button>
        )}
      </div>

      {/* Navigation items */}
      <div className="flex-1 space-y-1 p-3 overflow-y-auto">
        {!collapsed && (
          <p className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400/80">
            Hub Management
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
                onSelectNav(item.id as VendorNavSection)
                if (onCloseMobile) onCloseMobile()
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all ${
                isSelected
                  ? "bg-emerald-500 text-zinc-950 shadow-md font-bold"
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
                      className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                        isSelected ? "bg-zinc-950/20 text-zinc-950" : "bg-white/10 text-emerald-300"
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

      {/* Partner Profile & Sign Out Footer */}
      <div className="border-t border-emerald-900/60 p-3 space-y-2">
        {!collapsed ? (
          <>
            <div className="flex items-center gap-3 rounded-xl bg-white/5 p-2.5 border border-white/5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300 font-bold text-xs">
                {user?.name ? user.name.split(" ").map(n => n[0]).join("") : "VP"}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-white">{user?.name || "Partner Representative"}</p>
                <p className="truncate text-[10px] text-zinc-400">{vendorName}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-950/60 border border-emerald-800/60 px-3 py-2 text-xs font-bold text-emerald-200 hover:bg-emerald-900 hover:text-white transition-colors"
            >
              <LogOut className="size-3.5" />
              <span>Sign Out</span>
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300 font-bold text-xs">
              {user?.name ? user.name.split(" ").map(n => n[0]).join("") : "VP"}
            </div>
            <button
              type="button"
              onClick={logout}
              className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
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
      {/* Desktop Fixed Sidebar */}
      <aside
        className={`hidden lg:block fixed inset-y-0 left-0 z-40 border-r border-emerald-900/50 shadow-lg transition-all duration-300 ${
          collapsed ? "w-16" : "w-64"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Backdrop and Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative flex w-72 max-w-[80vw] flex-1 flex-col shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  )
}
