"use client"

import { useState } from "react"
import { Lock, Server } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

type SettingsTabProps = {
  apiScraperFreq: string
  onScraperFreqChange: (freq: string) => void
  priceBeatBonus: string
  onPriceBeatBonusChange: (bonus: string) => void
  onSave: () => void
}

export function SettingsTab({
  apiScraperFreq,
  onScraperFreqChange,
  priceBeatBonus,
  onPriceBeatBonusChange,
  onSave,
}: SettingsTabProps) {
  return (
    <div className="space-y-6">
      <div>
        <Badge className="bg-zinc-200 text-zinc-800 border-zinc-300 mb-1">
          System Configurations
        </Badge>
        <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
          Platform API & Security Settings
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          Configure third-party price scrapers, geocoding endpoints, and RBAC authentication policies.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Card className="rounded-3xl border-zinc-200 p-6 space-y-4 shadow-xs">
          <h3 className="font-bold text-sm text-zinc-900 flex items-center gap-2">
            <Server className="size-4 text-emerald-600" /> Scraper API Sync Settings
          </h3>
          <label className="block space-y-1 text-xs font-bold text-zinc-700">
            Scrape Cache Interval
            <select
              value={apiScraperFreq}
              onChange={(e) => onScraperFreqChange(e.target.value)}
              className="h-10 w-full rounded-xl border border-input bg-white px-3 text-xs font-semibold"
            >
              <option value="5 mins">Every 5 minutes (Aggressive)</option>
              <option value="15 mins">Every 15 minutes (Standard Production)</option>
              <option value="1 hour">Every 1 hour (Low Quota)</option>
            </select>
          </label>

          <label className="block space-y-1 text-xs font-bold text-zinc-700">
            Competitor Beat Margin Bonus (₹)
            <Input
              value={priceBeatBonus}
              onChange={(e) => onPriceBeatBonusChange(e.target.value)}
              className="h-10 rounded-xl"
            />
            <span className="text-[11px] text-zinc-500">
              Additional value offered on ReCell over highest Flipkart / Cashify quote.
            </span>
          </label>

          <Button
            onClick={onSave}
            className="w-full bg-emerald-600 hover:bg-emerald-500 font-bold rounded-xl text-xs"
          >
            Save Scraper Settings
          </Button>
        </Card>

        <Card className="rounded-3xl border-zinc-200 p-6 space-y-4 shadow-xs">
          <h3 className="font-bold text-sm text-zinc-900 flex items-center gap-2">
            <Lock className="size-4 text-emerald-600" /> Security & RBAC Session Policy
          </h3>
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-zinc-700">Enforce Multi-Factor Authentication (MFA)</span>
              <Badge className="bg-emerald-100 text-emerald-800">Enabled</Badge>
            </div>
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-zinc-700">Vendor Login Session Timeout</span>
              <span className="font-bold text-zinc-800">8 Hours</span>
            </div>
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-zinc-700">Geofence Pincode Verification</span>
              <Badge className="bg-emerald-100 text-emerald-800">Strict Match</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-700">Digital Data Wipe Certificate</span>
              <Badge className="bg-emerald-100 text-emerald-800">Automated PDF</Badge>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
