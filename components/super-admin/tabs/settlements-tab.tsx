"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { SettlementTransaction } from "@/lib/types"

type SettlementsTabProps = {
  settlements: SettlementTransaction[]
  totalSettledGMV: number
  totalCommissions: number
}

export function SettlementsTab({
  settlements,
  totalSettledGMV,
  totalCommissions,
}: SettlementsTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge className="bg-blue-100 text-blue-800 border-blue-300 mb-1">
            Financial Ledger
          </Badge>
          <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
            Customer Settlements & Commission Ledger
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Instant UPI payouts to customers and franchise commission settlement records.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="rounded-2xl border-zinc-200 p-4">
          <span className="text-xs font-semibold text-zinc-500">Total Customer Payouts</span>
          <p className="text-2xl font-black text-zinc-900 mt-1">
            ₹{totalSettledGMV.toLocaleString("en-IN")}
          </p>
          <span className="text-[11px] text-emerald-600 font-bold">100% Doorstep Payout SLA</span>
        </Card>
        <Card className="rounded-2xl border-zinc-200 p-4">
          <span className="text-xs font-semibold text-zinc-500">Platform Commission Earned</span>
          <p className="text-2xl font-black text-emerald-700 mt-1">
            ₹{totalCommissions.toLocaleString("en-IN")}
          </p>
          <span className="text-[11px] text-zinc-500">Retained automatically at settlement</span>
        </Card>
        <Card className="rounded-2xl border-zinc-200 p-4">
          <span className="text-xs font-semibold text-zinc-500">Settlement Gateway Status</span>
          <p className="text-sm font-bold text-zinc-900 mt-2 flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-emerald-500" /> RazorpayX Payouts Live
          </p>
          <span className="text-[11px] text-zinc-400">Instant UPI & IMPS Webhooks</span>
        </Card>
      </div>

      <Card className="rounded-3xl border-zinc-200 shadow-xs overflow-hidden">
        <CardHeader className="border-b pb-4">
          <CardTitle className="text-base font-bold">Recent Completed Settlements</CardTitle>
          <p className="text-xs text-zinc-500">
            Transactions triggered immediately upon vendor physical verification.
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b bg-zinc-50 font-bold text-zinc-600">
                <tr>
                  <th className="p-3.5 pl-6">Order & Tx ID</th>
                  <th className="p-3.5">Customer</th>
                  <th className="p-3.5">Fulfilling Vendor</th>
                  <th className="p-3.5">Paid to Customer</th>
                  <th className="p-3.5">Commission</th>
                  <th className="p-3.5">Mode</th>
                  <th className="p-3.5 pr-6 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y text-zinc-700">
                {settlements.map((tx) => (
                  <tr key={tx.id} className="hover:bg-zinc-50">
                    <td className="p-3.5 pl-6">
                      <span className="font-bold text-zinc-900">{tx.orderId}</span>
                      <span className="block text-[10px] text-zinc-400 font-mono">{tx.id}</span>
                    </td>
                    <td className="p-3.5 font-medium">{tx.customer}</td>
                    <td className="p-3.5">{tx.vendorName}</td>
                    <td className="p-3.5 font-bold text-emerald-700">
                      ₹{tx.amount.toLocaleString("en-IN")}
                    </td>
                    <td className="p-3.5 font-semibold text-zinc-800">
                      ₹{tx.commission.toLocaleString("en-IN")}
                    </td>
                    <td className="p-3.5">{tx.payoutMode}</td>
                    <td className="p-3.5 pr-6 text-right">
                      <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 text-[10px]">
                        {tx.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
