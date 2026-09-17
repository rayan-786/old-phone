"use client"

import { Building2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Store, Vendor } from "@/lib/types"

type VendorsTabProps = {
  vendors: Vendor[]
  stores: Store[]
}

export function VendorsTab({ vendors, stores }: VendorsTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 mb-1">
            Franchise Network
          </Badge>
          <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
            Vendor Partner Franchises & Store Hubs
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Configure vendor commission splits, service areas, and store capacity limits.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {vendors.map((vendor) => (
          <Card key={vendor.id} className="rounded-2xl border-zinc-200 p-5 shadow-xs">
            <div className="flex items-start justify-between">
              <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 font-bold">
                <Building2 className="size-5" />
              </div>
              <Badge className="bg-emerald-50 text-emerald-700 border-emerald-300">
                {vendor.commissionRate}% Commission
              </Badge>
            </div>

            <div className="mt-4">
              <h3 className="text-base font-bold text-zinc-900">{vendor.name}</h3>
              <p className="text-xs text-zinc-500">
                {vendor.contactPerson} ({vendor.phone}) · {vendor.city}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 border-t pt-3 text-center text-xs">
              <div>
                <span className="text-zinc-400 block text-[10px]">Stores</span>
                <span className="font-bold text-zinc-900">{vendor.storeCount}</span>
              </div>
              <div>
                <span className="text-zinc-400 block text-[10px]">Bought</span>
                <span className="font-bold text-emerald-700">{vendor.boughtPhones}</span>
              </div>
              <div>
                <span className="text-zinc-400 block text-[10px]">Rating</span>
                <span className="font-bold text-zinc-900">★ {vendor.rating}</span>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-zinc-50 p-2.5 text-[11px] text-zinc-600">
              <span className="font-bold text-zinc-700">Pincodes:</span> {vendor.pincodes}
            </div>
          </Card>
        ))}
      </div>

      {/* Store Locations Matrix */}
      <Card className="rounded-3xl border-zinc-200 shadow-xs">
        <CardHeader className="border-b pb-4">
          <CardTitle className="text-base font-bold">Physical Store Branches & Diagnostic Vaults</CardTitle>
          <p className="text-xs text-zinc-500">
            Locations equipped with certified physical diagnostic kits and device vaults.
          </p>
        </CardHeader>
        <CardContent className="p-4 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {stores.map((store) => (
              <div key={store.id} className="rounded-2xl border border-zinc-200 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-900">{store.name}</span>
                  <Badge variant="outline" className="text-[10px]">
                    {store.status}
                  </Badge>
                </div>
                <p className="text-xs text-zinc-500 mt-1">
                  {store.area} · {store.city}
                </p>
                <p className="text-[11px] text-emerald-700 font-semibold mt-2">
                  {store.jobsToday} pickups scheduled today · {store.pincodes}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
