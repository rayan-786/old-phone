"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Shield, Building2, Truck, Smartphone, LogOut, User, KeyRound } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export function PortalNav() {
  const pathname = usePathname()
  const { user, role, logout } = useAuth()

  const portals = [
    {
      name: "Customer Portal",
      href: "/",
      port: ":3005",
      icon: Smartphone,
      active: pathname === "/",
    },
    {
      name: "Super Admin",
      href: "/super-admin",
      port: ":3000",
      icon: Shield,
      active: pathname.startsWith("/super-admin"),
    },
    {
      name: "Ops Admin",
      href: "/admin",
      port: ":4000",
      icon: Building2,
      active: pathname === "/admin",
    },
    {
      name: "Vendor Hub",
      href: "/vendor",
      port: ":4000",
      icon: Truck,
      active: pathname === "/vendor",
    },
  ]

  return (
    <div className="sticky top-0 z-50 border-b border-emerald-950/30 bg-[#061e15] text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-2 text-xs sm:px-6">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="flex size-6 items-center justify-center rounded-lg bg-emerald-500 font-black text-black text-[11px] shadow-sm">
              RC
            </span>
            <span className="hidden font-bold tracking-tight text-white md:inline group-hover:text-emerald-300 transition-colors">
              ReCell Suite
            </span>
          </Link>
        </div>

        {/* Port-labeled Portals */}
        <nav className="flex items-center gap-1 sm:gap-1.5">
          {portals.map((portal) => {
            const Icon = portal.icon
            return (
              <Link
                key={portal.href}
                href={portal.href}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium transition-all ${
                  portal.active
                    ? "bg-emerald-500 text-black shadow-sm font-bold"
                    : "text-zinc-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="size-3.5" />
                <span className="hidden sm:inline">{portal.name}</span>
                <span className="sm:hidden">{portal.name.split(" ")[0]}</span>
                <span
                  className={`rounded px-1.5 py-0.2 text-[10px] font-mono font-semibold ${
                    portal.active
                      ? "bg-black/20 text-black"
                      : "bg-white/10 text-emerald-300"
                  }`}
                >
                  {portal.port}
                </span>
              </Link>
            )
          })}
        </nav>

        {/* User Session & Logout / Login */}
        <div className="flex items-center gap-2">
          {user ? (
            <div className="flex items-center gap-2">
              <div className="hidden lg:flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-[11px]">
                <User className="size-3 text-emerald-400" />
                <span className="font-semibold text-zinc-200">{user.name}</span>
                <span className="rounded bg-emerald-500/20 px-1 py-0.2 text-[9px] font-bold text-emerald-300 uppercase">
                  {role}
                </span>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-1 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 px-2.5 py-1 text-[11px] font-bold transition-all"
                title="Sign Out of Session"
              >
                <LogOut className="size-3" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1 text-[11px] font-bold shadow-sm transition-all"
            >
              <KeyRound className="size-3" />
              <span>Login</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
