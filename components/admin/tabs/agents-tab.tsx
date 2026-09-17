"use client"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import type { FieldAgent, Store } from "@/lib/types"

type AgentsTabProps = {
  agents: FieldAgent[]
  stores: Store[]
}

export function AgentsTab({ agents, stores }: AgentsTabProps) {
  return (
    <div className="space-y-6">
      <div>
        <Badge className="bg-indigo-100 text-indigo-800 border-indigo-300 mb-1">
          Fleet Management
        </Badge>
        <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
          On-Ground Field Executives Roster
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          Certified pickup runners equipped with mobile cameras and digital diagnostic kits.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {agents.map((agent) => {
          const store = stores.find((s) => s.id === agent.storeId)
          return (
            <Card key={agent.id} className="rounded-2xl border-zinc-200 p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-xl bg-blue-100 text-blue-800 font-bold text-sm">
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
                  <span className="text-zinc-400 block text-[10px]">Active Pickups</span>
                  <span className="font-bold text-zinc-800">{agent.activePickups}</span>
                </div>
                <div>
                  <span className="text-zinc-400 block text-[10px]">Rating</span>
                  <span className="font-bold text-emerald-700">★ {agent.rating}</span>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
