"use client"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import type { Store, Vendor } from "@/lib/types"

type StoresTabProps = {
  stores: Store[]
  vendors: Vendor[]
}

export function StoresTab({ stores, vendors }: StoresTabProps) {
  return (
    <div className="space-y-6">
      <div>
        <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 mb-1">
          Territory Coverage
        </Badge>
        <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
          Geofenced Partner Hubs & Pincodes
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          Physical hubs equipped with diagnostic stations and authorized reverse logistics runners.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {stores.map((store) => {
          const vendor = vendors.find((v) => v.id === store.vendorId)
          return (
            <Card key={store.id} className="rounded-2xl border-zinc-200 p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-zinc-900 text-sm">{store.name}</span>
                <Badge className="bg-emerald-100 text-emerald-800 text-[10px]">
                  {store.status}
                </Badge>
              </div>
              <p className="text-xs text-zinc-500 mt-1">
                {store.area} · {store.city} ({store.distance} radius)
              </p>
              <p className="text-xs font-semibold text-blue-700 mt-3">
                Partner: {vendor?.name}
              </p>
              <div className="mt-3 rounded-xl bg-zinc-50 p-2.5 text-[11px] text-zinc-600">
                <span className="font-bold text-zinc-700">Mapped Pincodes:</span> {store.pincodes}
              </div>
              <div className="mt-3 flex items-center justify-between border-t pt-2.5 text-xs text-zinc-500">
                <span>{store.jobsToday} pickups today</span>
                <span className="text-emerald-600 font-bold">SLA: &lt; 2 hrs</span>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
