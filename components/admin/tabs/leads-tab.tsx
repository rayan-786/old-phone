"use client"

import { Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import type { Lead, LeadStatus, Vendor } from "@/lib/types"

type LeadsTabProps = {
  leads: Lead[]
  vendors: Vendor[]
  search: string
  onSearchChange: (search: string) => void
  statusFilter: string
  onStatusFilterChange: (status: string) => void
  onInspectLead: (leadId: string) => void
  statusTone: Record<LeadStatus, string>
}

export function LeadsTab({
  leads,
  vendors,
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  onInspectLead,
  statusTone,
}: LeadsTabProps) {
  const filteredLeads = leads.filter((l) => {
    const matchesSearch =
      `${l.customer} ${l.orderId} ${l.device} ${l.pickupAddress.pincode} ${l.pickupAddress.city}`
        .toLowerCase()
        .includes(search.toLowerCase())
    const matchesStatus = statusFilter === "all" || l.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge className="bg-blue-100 text-blue-800 border-blue-300 mb-1">
            Master Pipeline
          </Badge>
          <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
            Customer Trade-In Pipeline
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Filter by status, search by order ID, or inspect customer valuation details.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 size-3.5 text-zinc-400" />
            <Input
              placeholder="Search by name, order ID..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-8 h-8 text-xs rounded-xl w-52"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className="h-8 rounded-xl border border-input bg-white px-2.5 text-xs font-semibold"
          >
            <option value="all">All Status</option>
            <option value="New">New</option>
            <option value="Dispatched">Dispatched</option>
            <option value="Inspection due">Inspection Due</option>
            <option value="Final quote sent">Final Quote Sent</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      <Card className="rounded-3xl border-zinc-200 shadow-xs overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b bg-zinc-50 font-bold text-zinc-600">
                <tr>
                  <th className="p-3.5 pl-6">Order ID & Customer</th>
                  <th className="p-3.5">Device & Variant</th>
                  <th className="p-3.5">Pincode / City</th>
                  <th className="p-3.5">Initial / Final Quote</th>
                  <th className="p-3.5">Assigned Vendor</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 pr-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y text-zinc-700">
                {filteredLeads.map((lead) => {
                  const vendor = vendors.find((v) => v.id === lead.vendorId)
                  return (
                    <tr key={lead.id} className="hover:bg-zinc-50">
                      <td className="p-3.5 pl-6">
                        <p className="font-bold text-zinc-900">{lead.orderId}</p>
                        <p className="text-[11px] text-zinc-500">
                          {lead.customer} · {lead.phone}
                        </p>
                      </td>
                      <td className="p-3.5">
                        <p className="font-semibold text-zinc-800">{lead.device}</p>
                        <p className="text-[10px] text-zinc-400">{lead.variant}</p>
                      </td>
                      <td className="p-3.5">
                        <span className="font-mono font-bold text-zinc-900">
                          {lead.pickupAddress.pincode}
                        </span>
                        <span className="block text-[10px] text-zinc-400">
                          {lead.pickupAddress.city}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <span className="font-bold text-emerald-700">
                          ₹{lead.finalQuote.toLocaleString("en-IN")}
                        </span>
                        {lead.deductions > 0 && (
                          <span className="block text-[10px] text-rose-600 font-semibold">
                            -₹{lead.deductions} deduction
                          </span>
                        )}
                      </td>
                      <td className="p-3.5">
                        {vendor ? vendor.name : <span className="text-zinc-400">Not Dispatched</span>}
                      </td>
                      <td className="p-3.5">
                        <Badge className={`${statusTone[lead.status]} text-[10px]`}>
                          {lead.status}
                        </Badge>
                      </td>
                      <td className="p-3.5 pr-6 text-right">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onInspectLead(lead.id)}
                          className="h-7 text-[11px] rounded-lg"
                        >
                          View / Route
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
