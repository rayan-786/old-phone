"use client"

import { useState } from "react"
import { MapPinned, Zap } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Lead, LeadStatus, Store, Vendor } from "@/lib/types"

type DispatchTabProps = {
  leads: Lead[]
  vendors: Vendor[]
  stores: Store[]
  selectedLead: Lead
  onSelectLead: (leadId: string) => void
  onAutoDispatch: (leadId: string) => void
  onManualAssign: (leadId: string, vendorId: string) => void
  statusTone: Record<LeadStatus, string>
}

export function DispatchTab({
  leads,
  vendors,
  stores,
  selectedLead,
  onSelectLead,
  onAutoDispatch,
  onManualAssign,
  statusTone,
}: DispatchTabProps) {
  const [manualVendorId, setManualVendorId] = useState<string>(vendors[0]?.id ?? "")

  function getNearestStoreForLead(lead: Lead): { store: Store | null; vendor: Vendor | null } {
    const leadPincode = lead.pickupAddress.pincode.trim()
    const matchedStore = stores.find((s) => s.pincodes.includes(leadPincode)) || stores[0]
    const matchedVendor = vendors.find((v) => v.id === matchedStore.vendorId) || vendors[0]
    return { store: matchedStore, vendor: matchedVendor }
  }

  const { store, vendor } = getNearestStoreForLead(selectedLead)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge className="bg-blue-100 text-blue-800 border-blue-300 mb-1">
            Automated Reverse Logistics
          </Badge>
          <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
            Smart Pincode Dispatch & Routing Console
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Incoming trade-ins matched by location geofencing to the closest partner store.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Queue List */}
        <Card className="rounded-3xl border-zinc-200 shadow-xs overflow-hidden">
          <CardHeader className="border-b pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-bold">Pending Pickups Queue</CardTitle>
                <p className="text-xs text-zinc-500">
                  Click an order to inspect location and auto-dispatch to closest store.
                </p>
              </div>
              <Badge className="bg-blue-600 text-white text-xs">
                {leads.filter((l) => l.status === "New" || l.status === "Dispatched").length} Ready
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y text-xs">
              {leads.map((lead) => {
                const isSelected = selectedLead.id === lead.id
                const assignedVendor = vendors.find((v) => v.id === lead.vendorId)
                return (
                  <button
                    key={lead.id}
                    type="button"
                    onClick={() => onSelectLead(lead.id)}
                    className={`flex w-full items-center justify-between p-4 text-left transition-all hover:bg-zinc-50 ${
                      isSelected ? "bg-blue-50/60 border-l-4 border-blue-600" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-zinc-900">{lead.customer}</span>
                        <span className="font-mono text-[10px] text-zinc-400">{lead.orderId}</span>
                      </div>
                      <p className="text-zinc-600 mt-0.5">
                        {lead.device} ({lead.variant}) ·{" "}
                        <span className="font-semibold text-zinc-800">
                          {lead.pickupAddress.city} {lead.pickupAddress.pincode}
                        </span>
                      </p>
                      <p className="text-[10px] text-zinc-400 mt-0.5">
                        Pickup: {lead.schedule.date}, {lead.schedule.timeSlot}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="font-bold text-zinc-900 text-sm block">
                        ₹{lead.finalQuote.toLocaleString("en-IN")}
                      </span>
                      <Badge className={`${statusTone[lead.status]} text-[10px]`}>
                        {lead.status}
                      </Badge>
                      <span className="block text-[10px] text-zinc-500 mt-0.5">
                        {assignedVendor ? assignedVendor.name.split(" ")[0] : "Needs Dispatch"}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Routing Controller */}
        <Card className="rounded-3xl border-zinc-200 shadow-xs h-fit">
          <CardHeader className="border-b pb-4">
            <CardTitle className="text-base font-bold">Geofenced Dispatch Matcher</CardTitle>
            <p className="text-xs text-zinc-500">
              Order: <span className="font-mono font-bold text-zinc-800">{selectedLead.orderId}</span>
            </p>
          </CardHeader>
          <CardContent className="p-5 space-y-5">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 space-y-2 text-xs">
              <span className="text-zinc-400 block text-[10px] uppercase font-bold">
                Customer Pickup Details
              </span>
              <p className="font-bold text-zinc-900 text-sm">{selectedLead.customer}</p>
              <p className="text-zinc-600">
                {selectedLead.pickupAddress.fullAddress}, {selectedLead.pickupAddress.city} -{" "}
                <strong className="text-blue-700">{selectedLead.pickupAddress.pincode}</strong>
              </p>
              <p className="text-zinc-500">Phone: {selectedLead.phone}</p>
            </div>

            <div className="rounded-2xl border-2 border-dashed border-blue-300 bg-blue-50/40 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                  <MapPinned className="size-4 text-blue-600" /> Nearest Verified Store
                </span>
                <Badge className="bg-blue-600 text-white text-[10px]">
                  {store?.distance || "2.1 km"}
                </Badge>
              </div>
              <div>
                <p className="font-bold text-zinc-900 text-sm">{store?.name}</p>
                <p className="text-xs text-zinc-600">
                  Partner: <strong>{vendor?.name}</strong>
                </p>
                <p className="text-[11px] text-zinc-500 mt-0.5">
                  Pincodes: {store?.pincodes} · Status: {store?.status}
                </p>
              </div>

              <Button
                onClick={() => onAutoDispatch(selectedLead.id)}
                className="w-full bg-blue-600 hover:bg-blue-500 font-bold text-white rounded-xl shadow-xs"
              >
                <Zap className="mr-1.5 size-4" /> Auto-Dispatch Order to Store
              </Button>
            </div>

            <div className="space-y-2 border-t pt-4">
              <label className="block text-xs font-bold text-zinc-700">
                Manual Vendor Override
              </label>
              <div className="flex gap-2">
                <select
                  value={manualVendorId}
                  onChange={(e) => setManualVendorId(e.target.value)}
                  className="h-9 w-full rounded-xl border border-input bg-white px-3 text-xs font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {vendors.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} ({v.city})
                    </option>
                  ))}
                </select>
                <Button
                  variant="outline"
                  onClick={() => onManualAssign(selectedLead.id, manualVendorId)}
                  className="shrink-0 text-xs rounded-xl"
                >
                  Reassign
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
