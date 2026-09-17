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
    <div className="flex h-full flex-col bg-white text-zinc-900 border-r border-zinc-200 shadow-2xs">
      {/* Brand & Store Header */}
      <div className="flex h-16 items-center justify-between border-b border-zinc-100 px-4">
        {!collapsed ? (
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-xl bg-blue-600 text-white font-extrabold text-xs shadow-xs">
              VP
            </div>
            <div className="min-w-0">
              <p className="truncate font-extrabold text-sm tracking-tight text-zinc-900">{vendorName}</p>
              <p className="text-[10px] text-blue-700 font-bold">{vendorCity} Hub</p>
            </div>
          </div>
        ) : (
          <div className="mx-auto flex size-8 items-center justify-center rounded-xl bg-blue-600 text-white font-extrabold text-xs shadow-xs">
            VP
          </div>
        )}
        <button
          type="button"
          onClick={onToggleCollapse}
          className="hidden lg:flex rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 transition-colors"
          title="Toggle Sidebar"
        >
          {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
        </button>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
          >
            <X className="size-5" />
          </button>
        )}
      </div>

      {/* Navigation items */}
      <div className="flex-1 space-y-1 p-3 overflow-y-auto">
        {!collapsed && (
          <p className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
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
                  ? "bg-blue-600 text-white shadow-xs font-bold"
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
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
                        isSelected ? "bg-white/20 text-white" : "bg-blue-50 text-blue-800"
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
      <div className="border-t border-zinc-100 p-3 space-y-2">
        {!collapsed ? (
          <>
            <div className="flex items-center gap-2.5 rounded-xl bg-zinc-50 p-2.5 border border-zinc-200/60">
              <div className="flex size-8 items-center justify-center rounded-lg bg-blue-100 text-blue-800 font-bold text-xs">
                {user?.name ? user.name.split(" ").map(n => n[0]).join("") : "VP"}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-extrabold text-zinc-900">{user?.name || "Partner Representative"}</p>
                <p className="truncate text-[10px] text-zinc-500 font-medium">{vendorName}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200/80 px-3 py-2 text-xs font-bold transition-colors"
            >
              <LogOut className="size-3.5" />
              <span>Sign Out</span>
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-blue-100 text-blue-800 font-bold text-xs">
              {user?.name ? user.name.split(" ").map(n => n[0]).join("") : "VP"}
            </div>
            <button
              type="button"
              onClick={logout}
              className="p-2 text-red-700 hover:bg-red-50 rounded-lg transition-colors"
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
        className={`hidden lg:block fixed inset-y-0 left-0 z-40 border-r border-zinc-200 shadow-lg transition-all duration-300 ${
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
