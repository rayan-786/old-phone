"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function PayoutsTab() {
  const [payoutRequested, setPayoutRequested] = useState(false)

  return (
    <div className="space-y-6">
      <div>
        <Badge className="bg-blue-100 text-blue-800 border-blue-200 mb-1">
          Franchise Balance
        </Badge>
        <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
          Instant UPI Wallet & Settlement Ledger
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          Funds disbursed directly to customers on doorstep and franchise commission balance.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="rounded-2xl border-zinc-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-zinc-500">Available Wallet Float</span>
          <p className="text-3xl font-black text-zinc-900 mt-1">₹1,85,000</p>
          <span className="text-xs text-blue-600 font-bold">Auto-replenished float</span>
        </Card>
        <Card className="rounded-2xl border-zinc-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-zinc-500">Unsettled Commission</span>
          <p className="text-3xl font-black text-blue-700 mt-1">₹34,200</p>
          <span className="text-xs text-zinc-500">Ready for bank withdrawal</span>
        </Card>
        <Card className="rounded-2xl border-zinc-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold text-zinc-500">Direct Bank Settlement</span>
            <p className="text-xs font-bold text-zinc-800 mt-1">HDFC Bank · A/c *8904</p>
          </div>
          <Button
            onClick={() => {
              setPayoutRequested(true)
              setTimeout(() => setPayoutRequested(false), 3000)
            }}
            className="mt-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs"
          >
            {payoutRequested ? "Withdrawal Queued!" : "Withdraw to Bank Account"}
          </Button>
        </Card>
      </div>
    </div>
  )
}
