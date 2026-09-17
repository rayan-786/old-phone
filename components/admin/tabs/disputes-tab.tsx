"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { DisputeTicket } from "@/lib/types"

type DisputesTabProps = {
  disputes: DisputeTicket[]
  onResolveDispute: (ticketId: string, resolution: "Resolved (Refund)" | "Rejected") => void
}

export function DisputesTab({ disputes, onResolveDispute }: DisputesTabProps) {
  return (
    <div className="space-y-6">
      <div>
        <Badge className="bg-rose-100 text-rose-800 border-rose-300 mb-1">
          Quality Assurance
        </Badge>
        <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
          Inspection Dispute Resolution Queue
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          Review cases where customer contested defect photo deductions made during physical check.
        </p>
      </div>

      <div className="space-y-3">
        {disputes.map((ticket) => (
          <Card key={ticket.id} className="rounded-2xl border-zinc-200 p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-zinc-900 text-sm">{ticket.orderId}</span>
                  <Badge className="bg-rose-100 text-rose-800 border-rose-300 text-[10px]">
                    -₹{ticket.disputedDeduction} Contested
                  </Badge>
                  <span className="text-xs text-zinc-400">{ticket.createdAt}</span>
                </div>
                <p className="text-xs text-zinc-700 mt-1">
                  Customer: <strong>{ticket.customer}</strong> · Inspecting Agent:{" "}
                  <strong>{ticket.agentName}</strong>
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Claim reason: &ldquo;{ticket.reason}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onResolveDispute(ticket.id, "Rejected")}
                  className="text-xs rounded-xl"
                >
                  Uphold Agent Deduction
                </Button>
                <Button
                  size="sm"
                  onClick={() => onResolveDispute(ticket.id, "Resolved (Refund)")}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl"
                >
                  Approve Customer Refund
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
