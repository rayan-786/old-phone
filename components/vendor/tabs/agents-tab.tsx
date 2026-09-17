"use client"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import type { FieldAgent } from "@/lib/types"

type AgentsTabProps = {
  agents: FieldAgent[]
}

export function AgentsTab({ agents }: AgentsTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge className="bg-indigo-100 text-indigo-800 border-indigo-300 mb-1">
            On-Duty Fleet
          </Badge>
          <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
            Store Field Executives & Pickup Runners
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Manage doorstep delivery boys, bikes, mobile diagnostic kits, and phone contacts.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {agents.map((agent) => (
          <Card key={agent.id} className="rounded-2xl border-zinc-200 p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 font-bold text-sm">
                {agent.name.slice(0, 2).toUpperCase()}
              </div>
              <Badge className="bg-emerald-100 text-emerald-800 text-[10px]">
                {agent.status}
              </Badge>
            </div>
            <h3 className="font-bold text-zinc-900 text-sm mt-3">{agent.name}</h3>
            <p className="text-xs text-zinc-500">{agent.phone}</p>
            <p className="text-xs text-zinc-600 mt-1">Bike: {agent.vehicleNumber}</p>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t pt-3 text-center text-xs">
              <div>
                <span className="text-zinc-400 block text-[10px]">Today&apos;s Pickups</span>
                <span className="font-bold text-zinc-800">{agent.completedToday}</span>
              </div>
              <div>
                <span className="text-zinc-400 block text-[10px]">Customer Rating</span>
                <span className="font-bold text-emerald-700">★ {agent.rating}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
