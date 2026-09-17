"use client"

import {
  Activity,
  Building2,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  CreditCard,
  Settings,
  Users,
  LogOut,
  X,
  Shield,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export type SuperAdminNavSection =
  | "overview"
  | "rbac"
  | "vendors"
  | "pricing"
  | "settlements"
  | "settings"

type SuperAdminSidebarProps = {
  activeNav: SuperAdminNavSection
  onSelectNav: (section: SuperAdminNavSection) => void
  collapsed: boolean
  onToggleCollapse: () => void
  mobileOpen: boolean
  onCloseMobile: () => void
  userCount: number
  vendorCount: number
}

export function SuperAdminSidebar({
  activeNav,
  onSelectNav,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  userCount,
  vendorCount,
}: SuperAdminSidebarProps) {
  const { user, logout } = useAuth()

  const navLinks = [
    { id: "overview", label: "Executive Overview", icon: Activity },
    { id: "rbac", label: "RBAC & Credentials", icon: Users, badge: userCount },
    { id: "vendors", label: "Franchise & Stores", icon: Building2, badge: vendorCount },
    { id: "pricing", label: "Pricing & Scrapers", icon: CircleDollarSign },
    { id: "settlements", label: "Settlement Audit", icon: CreditCard },
    { id: "settings", label: "Security & API", icon: Settings },
  ]

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#071911] text-white border-r border-emerald-950/40">
      {/* Sidebar Header */}
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
        {!collapsed ? (
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-xl bg-emerald-500 text-black font-black text-xs shadow-sm">
              RC
            </div>
            <div>
              <p className="font-extrabold text-sm tracking-tight text-white leading-none">
                Super Admin
              </p>
              <p className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase mt-1">
                Root Console
              </p>
            </div>
          </div>
        ) : (
          <div className="mx-auto flex size-8 items-center justify-center rounded-xl bg-emerald-500 text-black font-black text-xs">
            RC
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

      {/* Navigation Links */}
      <div className="flex-1 space-y-1 p-3 overflow-y-auto">
        {!collapsed && (
          <p className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400/60">
            System Control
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
                onSelectNav(item.id as SuperAdminNavSection)
                onCloseMobile()
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all ${
                isSelected
                  ? "bg-emerald-500 text-black shadow-md font-bold"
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
                        isSelected ? "bg-black/20 text-black" : "bg-white/10 text-emerald-300"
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

      {/* Sidebar Footer with Logged In User & Sign Out */}
      <div className="border-t border-white/10 p-3 space-y-2">
        {!collapsed ? (
          <>
            <div className="flex items-center gap-2.5 rounded-xl bg-white/5 p-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300 font-bold text-xs">
                <Shield className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-white">
                  {user?.name || "Rajesh Singhania"}
                </p>
                <p className="truncate text-[10px] text-emerald-400 font-medium">Root Super Admin</p>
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
            <div className="mx-auto flex size-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300 font-bold text-xs">
              <Shield className="size-4" />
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
      {/* Desktop Fixed Sidebar */}
      <aside
        className={`hidden lg:block fixed inset-y-0 left-0 z-40 h-screen transition-all duration-300 ${
          collapsed ? "w-16" : "w-64"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Backdrop & Overlay */}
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
