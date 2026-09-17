"use client"

import { useState } from "react"
import { Smartphone } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { JobType, Lead } from "@/lib/types"

type PickupsTabProps = {
  leads: Lead[]
  onSelectLeadForInspection: (leadId: string) => void
}

export function PickupsTab({ leads, onSelectLeadForInspection }: PickupsTabProps) {
  const [activeJobType, setActiveJobType] = useState<JobType>("Selling")

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 mb-1">
            Assigned Pipeline
          </Badge>
          <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
            Territory Pickup Orders
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Pickups assigned by Central Ops based on customer pincode mapping.
          </p>
        </div>
        <div className="flex gap-2">
          {(["Selling", "Buying", "Exchange"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setActiveJobType(type)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                activeJobType === type
                  ? "bg-emerald-600 text-white"
                  : "bg-white border border-zinc-200 text-zinc-600"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <Card className="rounded-3xl border-zinc-200 shadow-xs overflow-hidden">
        <CardContent className="p-0">
          <div className="divide-y text-xs">
            {leads
              .filter((l) => l.jobType === activeJobType)
              .map((lead) => (
                <div
                  key={lead.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 hover:bg-zinc-50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 font-bold">
                      <Smartphone className="size-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-zinc-900 text-sm">{lead.customer}</span>
                        <span className="font-mono text-[10px] text-zinc-400">{lead.orderId}</span>
                      </div>
                      <p className="text-zinc-600">
                        {lead.device} ({lead.variant}) · {lead.pickupAddress.fullAddress}
                      </p>
                      <p className="text-[10px] text-zinc-400">
                        Slot: {lead.schedule.date}, {lead.schedule.timeSlot}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="font-bold text-zinc-900 text-sm block">
                        ₹{lead.finalQuote.toLocaleString("en-IN")}
                      </span>
                      <Badge className="bg-amber-100 text-amber-800 border-amber-300 text-[9px]">
                        {lead.status}
                      </Badge>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => onSelectLeadForInspection(lead.id)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl"
                    >
                      Inspect Phone →
                    </Button>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
