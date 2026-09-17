"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { StoreInventory } from "@/lib/types"

type InventoryTabProps = {
  inventory: StoreInventory[]
}

export function InventoryTab({ inventory }: InventoryTabProps) {
  return (
    <div className="space-y-6">
      <div>
        <Badge className="bg-zinc-200 text-zinc-800 border-zinc-300 mb-1">
          Store Vault
        </Badge>
        <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
          Received Devices & Vault Inventory
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          Physical phones collected from customers stored in certified fireproof diagnostic vaults.
        </p>
      </div>

      <Card className="rounded-3xl border-zinc-200 shadow-xs overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b bg-zinc-50 font-bold text-zinc-600">
                <tr>
                  <th className="p-3.5 pl-6">Device & Grade</th>
                  <th className="p-3.5">IMEI Number</th>
                  <th className="p-3.5">Purchase Price</th>
                  <th className="p-3.5">Vault Location</th>
                  <th className="p-3.5">Date Received</th>
                  <th className="p-3.5 pr-6 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y text-zinc-700">
                {inventory.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50">
                    <td className="p-3.5 pl-6 font-bold text-zinc-900">
                      {item.device}
                      <span className="block text-[10px] text-emerald-700 font-semibold">
                        {item.grade}
                      </span>
                    </td>
                    <td className="p-3.5 font-mono text-[11px] text-zinc-600">{item.imei}</td>
                    <td className="p-3.5 font-bold text-zinc-800">
                      ₹{item.buyPrice.toLocaleString("en-IN")}
                    </td>
                    <td className="p-3.5">{item.vaultLocation}</td>
                    <td className="p-3.5">{item.receivedDate}</td>
                    <td className="p-3.5 pr-6 text-right">
                      <Badge className="bg-emerald-100 text-emerald-800 text-[10px]">
                        {item.status}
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
