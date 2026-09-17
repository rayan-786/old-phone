"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { PricingRule } from "@/lib/types"

type PricingTabProps = {
  pricingRules: PricingRule[]
  onToggleRule: (id: string) => void
}

export function PricingTab({ pricingRules, onToggleRule }: PricingTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge className="bg-amber-100 text-amber-800 border-amber-300 mb-1">
            Valuation Algorithms
          </Badge>
          <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
            Pricing & Competitor Scraping Engine
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Automated scraping offset rules against Cashify and Flipkart APIs with defect depreciation formulas.
          </p>
        </div>
        <Badge className="bg-emerald-600 text-white font-bold px-3 py-1">
          Live Pricing Engine Active
        </Badge>
      </div>

      <Card className="rounded-3xl border-zinc-200 shadow-xs">
        <CardHeader className="border-b pb-4">
          <CardTitle className="text-base font-bold">Active Valuation Rules & Penalty Formulas</CardTitle>
          <p className="text-xs text-zinc-500">
            Control how competitor offers are beaten and how physical defects deduct cash.
          </p>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 space-y-4">
          {pricingRules.map((rule) => (
            <div
              key={rule.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-zinc-200 p-4 transition-all hover:border-emerald-400"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-zinc-900">{rule.label}</span>
                  <Badge
                    className={
                      rule.type === "bonus"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-zinc-100 text-zinc-700"
                    }
                  >
                    {rule.type.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-xs text-zinc-500 mt-0.5">{rule.description}</p>
                <p className="text-xs font-bold text-emerald-700 mt-1">{rule.value}</p>
              </div>
              <Button
                variant={rule.enabled ? "default" : "outline"}
                size="sm"
                onClick={() => onToggleRule(rule.id)}
                className={
                  rule.enabled
                    ? "bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs"
                    : "rounded-xl text-xs"
                }
              >
                {rule.enabled ? "Active" : "Disabled"}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
