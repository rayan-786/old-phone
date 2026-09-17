"use client"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

export function ReportsTab() {
  return (
    <div className="space-y-6">
      <div>
        <Badge className="bg-zinc-200 text-zinc-800 border-zinc-300 mb-1">
          Operations Telemetry
        </Badge>
        <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
          SLA Compliance & Reverse Logistics Metrics
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          Real-time tracking of doorstep arrival times, physical check duration, and payment success.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="rounded-2xl border-zinc-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-zinc-500">Doorstep Arrival SLA</span>
          <p className="text-3xl font-black text-emerald-700 mt-1">98.4%</p>
          <span className="text-xs text-zinc-500">Arrived within customer slot</span>
        </Card>
        <Card className="rounded-2xl border-zinc-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-zinc-500">Avg. Inspection Time</span>
          <p className="text-3xl font-black text-zinc-900 mt-1">14.2 Mins</p>
          <span className="text-xs text-zinc-500">Photo proof + instant UPI release</span>
        </Card>
        <Card className="rounded-2xl border-zinc-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-zinc-500">Customer NPS Score</span>
          <p className="text-3xl font-black text-zinc-900 mt-1">4.9 / 5.0</p>
          <span className="text-xs text-emerald-600 font-bold">Cashify benchmark beaten</span>
        </Card>
      </div>
    </div>
  )
}
