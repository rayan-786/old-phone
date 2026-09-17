"use client"

import { Archive, ClipboardCheck, PackageCheck } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { FieldAgent, Lead, Vendor } from "@/lib/types"

type DashboardTabProps = {
  vendor: Vendor
  leads: Lead[]
  agents: FieldAgent[]
  onNavigateTo: (section: "inspection" | "pickups" | "inventory") => void
}

export function DashboardTab({
  vendor,
  leads,
  agents,
  onNavigateTo,
}: DashboardTabProps) {
  return (
    <div className="space-y-6">
      <div>
        <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 mb-1">
          Store Hub Console
        </Badge>
        <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
          {vendor.name} · Operational Overview
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          Service territory: <strong>{vendor.pincodes}</strong> ({vendor.city})
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        <Card className="rounded-2xl border-zinc-200 p-4 shadow-xs">
          <span className="text-xs font-semibold text-zinc-500">Pickups Today</span>
          <p className="text-3xl font-black text-zinc-900 mt-1">{leads.length}</p>
          <span className="text-[11px] text-emerald-600 font-bold">100% on schedule</span>
        </Card>
        <Card className="rounded-2xl border-zinc-200 p-4 shadow-xs">
          <span className="text-xs font-semibold text-zinc-500">Pending Physical Checks</span>
          <p className="text-3xl font-black text-amber-600 mt-1">
            {leads.filter((l) => l.status === "Inspection due" || l.status === "Dispatched").length}
          </p>
          <span className="text-[11px] text-zinc-500">Doorstep camera required</span>
        </Card>
        <Card className="rounded-2xl border-zinc-200 p-4 shadow-xs">
          <span className="text-xs font-semibold text-zinc-500">Active Field Runners</span>
          <p className="text-3xl font-black text-zinc-900 mt-1">{agents.length} Executives</p>
          <span className="text-[11px] text-zinc-500">Covering Saket & CP</span>
        </Card>
        <Card className="rounded-2xl border-zinc-200 p-4 shadow-xs">
          <span className="text-xs font-semibold text-zinc-500">Franchise Earnings</span>
          <p className="text-3xl font-black text-emerald-700 mt-1">₹42,500</p>
          <span className="text-[11px] text-emerald-600 font-bold">8.5% margin retained</span>
        </Card>
      </div>

      <Card className="rounded-3xl border-zinc-200 shadow-xs">
        <CardHeader className="border-b pb-4">
          <CardTitle className="text-base font-bold">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 grid gap-3 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigateTo("inspection")}
            className="rounded-2xl border border-zinc-200 p-4 text-left hover:border-emerald-500 hover:bg-emerald-50/40 transition-all"
          >
            <ClipboardCheck className="size-6 text-emerald-600 mb-2" />
            <p className="font-bold text-sm text-zinc-900">Doorstep Physical Check</p>
            <p className="text-xs text-zinc-500 mt-0.5">Perform defect inspection & live price reduction.</p>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTo("pickups")}
            className="rounded-2xl border border-zinc-200 p-4 text-left hover:border-emerald-500 hover:bg-emerald-50/40 transition-all"
          >
            <PackageCheck className="size-6 text-emerald-600 mb-2" />
            <p className="font-bold text-sm text-zinc-900">View Assigned Pickups</p>
            <p className="text-xs text-zinc-500 mt-0.5">Check schedule slots across your pincodes.</p>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTo("inventory")}
            className="rounded-2xl border border-zinc-200 p-4 text-left hover:border-emerald-500 hover:bg-emerald-50/40 transition-all"
          >
            <Archive className="size-6 text-emerald-600 mb-2" />
            <p className="font-bold text-sm text-zinc-900">Store Vault Inventory</p>
            <p className="text-xs text-zinc-500 mt-0.5">Track collected devices with IMEI & grade.</p>
          </button>
        </CardContent>
      </Card>
    </div>
  )
}
