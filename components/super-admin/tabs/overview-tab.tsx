"use client"

import { Building2, UserPlus } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { UserAccount, Vendor } from "@/lib/types"

type OverviewTabProps = {
  vendors: Vendor[]
  users: UserAccount[]
  totalVolume: number
  onNavigateToRbac: () => void
}

export function OverviewTab({
  vendors,
  users,
  totalVolume,
  onNavigateToRbac,
}: OverviewTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 mb-1">
            Global Dashboard
          </Badge>
          <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
            ReCell Platform Master Metrics
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Live buyback GMV, reverse logistics velocity, and network partner health.
          </p>
        </div>
        <Button
          onClick={onNavigateToRbac}
          className="bg-emerald-600 hover:bg-emerald-500 font-bold text-white rounded-xl shadow-xs"
        >
          <UserPlus className="mr-1.5 size-4" /> Issue New Credentials
        </Button>
      </div>

      {/* Metric KPI Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="rounded-2xl border-zinc-200 shadow-xs">
          <CardContent className="p-4">
            <span className="text-xs font-semibold text-zinc-500">Gross Trade Value (GMV)</span>
            <p className="text-3xl font-black text-zinc-900 mt-1">₹2.84 Cr</p>
            <span className="text-[11px] text-emerald-600 font-bold">+24.6% this month</span>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-zinc-200 shadow-xs">
          <CardContent className="p-4">
            <span className="text-xs font-semibold text-zinc-500">Units Traded</span>
            <p className="text-3xl font-black text-emerald-700 mt-1">{totalVolume} Devices</p>
            <span className="text-[11px] text-zinc-500">Across 3 major metro hubs</span>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-zinc-200 shadow-xs">
          <CardContent className="p-4">
            <span className="text-xs font-semibold text-zinc-500">Franchise Revenue (Commissions)</span>
            <p className="text-3xl font-black text-zinc-900 mt-1">₹24.1 Lakh</p>
            <span className="text-[11px] text-emerald-600 font-bold">8.5% avg commission rate</span>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-zinc-200 shadow-xs">
          <CardContent className="p-4">
            <span className="text-xs font-semibold text-zinc-500">Active System Users</span>
            <p className="text-3xl font-black text-zinc-900 mt-1">{users.length}</p>
            <span className="text-[11px] text-zinc-500">Protected by RBAC matrix</span>
          </CardContent>
        </Card>
      </div>

      {/* Live Operations Ticker & Vendor Breakdown */}
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card className="rounded-3xl border-zinc-200 shadow-xs">
          <CardHeader className="border-b pb-4">
            <CardTitle className="text-base font-bold">City Franchise Trade Performance</CardTitle>
            <p className="text-xs text-zinc-500">
              Live volumes processed through partner stores in Delhi, Mumbai, and Pune.
            </p>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y text-xs">
              {vendors.map((vendor) => (
                <div key={vendor.id} className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 font-bold">
                      <Building2 className="size-4" />
                    </div>
                    <div>
                      <p className="font-bold text-zinc-900">{vendor.name}</p>
                      <p className="text-zinc-500 text-[11px]">
                        {vendor.city} · {vendor.storeCount} physical stores
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-zinc-900 text-sm block">
                      {vendor.boughtPhones} Phones Bought
                    </span>
                    <span className="text-[10px] text-emerald-600 font-semibold">
                      ★ {vendor.rating} Partner Score
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-zinc-200 shadow-xs">
          <CardHeader className="border-b pb-4">
            <CardTitle className="text-base font-bold">Live System Audit Stream</CardTitle>
            <p className="text-xs text-zinc-500">Real-time RBAC & reverse logistics activity.</p>
          </CardHeader>
          <CardContent className="p-4 space-y-3 text-xs">
            <div className="rounded-xl border border-zinc-100 bg-zinc-50 p-3">
              <p className="font-semibold text-zinc-800">New Order RC202403051234 Dispatched</p>
              <p className="text-[11px] text-zinc-500">Auto-routed to Northstar · Saket Hub (110017)</p>
              <span className="text-[10px] text-emerald-600">2 mins ago</span>
            </div>
            <div className="rounded-xl border border-zinc-100 bg-zinc-50 p-3">
              <p className="font-semibold text-zinc-800">Physical Defect Proof Verified</p>
              <p className="text-[11px] text-zinc-500">Agent Rohit Verma uploaded dent photo for -₹500</p>
              <span className="text-[10px] text-emerald-600">18 mins ago</span>
            </div>
            <div className="rounded-xl border border-zinc-100 bg-zinc-50 p-3">
              <p className="font-semibold text-zinc-800">Competitor API Scraper Synced</p>
              <p className="text-[11px] text-zinc-500">Cashify & Flipkart reference margins updated</p>
              <span className="text-[10px] text-emerald-600">25 mins ago</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
