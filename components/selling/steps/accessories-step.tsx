"use client"

import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import type { PhoneModel } from "@/lib/types"

type AccessoriesState = {
  charger: boolean
  cable: boolean
  box: boolean
  invoice: boolean
}

type AccessoriesStepProps = {
  model: PhoneModel
  accessories: AccessoriesState
  onToggleAccessory: (key: keyof AccessoriesState, val: boolean) => void
  onContinue: () => void
  onBack: () => void
}

export function AccessoriesStep({
  model,
  accessories,
  onToggleAccessory,
  onContinue,
  onBack,
}: AccessoriesStepProps) {
  const items = [
    { key: "charger" as const, label: "Original Charger", note: "Original power adapter" },
    { key: "cable" as const, label: "USB Cable", note: "Working charging cable" },
    { key: "box" as const, label: "Original Box", note: "With matching IMEI sticker" },
    { key: "invoice" as const, label: "Bill / Invoice", note: "Valid purchase invoice" },
  ]

  return (
    <Card className="rounded-3xl border-zinc-200 shadow-sm">
      <CardHeader className="border-b pb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">
              Sell &gt; {model.name} &gt; Accessories
            </p>
            <CardTitle className="text-xl font-bold sm:text-2xl mt-0.5">Accessories</CardTitle>
          </div>
          <span className="text-xs font-bold text-zinc-500">Step 4 of 6 (67%)</span>
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
          <div className="h-full bg-emerald-500 rounded-full w-[67%]" />
        </div>
      </CardHeader>
      <CardContent className="p-4 sm:p-6 space-y-5">
        <h3 className="text-base font-bold text-zinc-900">
          Do you have the original accessories?
        </h3>
        <div className="space-y-3">
          {items.map((item) => {
            const checked = accessories[item.key]
            return (
              <label
                key={item.key}
                className="flex cursor-pointer items-center justify-between rounded-2xl border border-zinc-200 p-4 transition-all hover:bg-zinc-50"
              >
                <div className="flex items-center gap-3">
                  <Checkbox
                    checked={checked}
                    onCheckedChange={(val) => onToggleAccessory(item.key, Boolean(val))}
                  />
                  <div>
                    <p className="font-bold text-zinc-900 text-sm">{item.label}</p>
                    <p className="text-xs text-zinc-500">{item.note}</p>
                  </div>
                </div>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                    checked
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-zinc-100 text-zinc-500"
                  }`}
                >
                  {checked ? "Included (+₹200-500)" : "Not available"}
                </span>
              </label>
            )
          })}
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="mr-2 size-4" /> Back
          </Button>
          <Button
            onClick={onContinue}
            className="bg-emerald-600 hover:bg-emerald-500 font-bold px-7 rounded-xl"
          >
            Calculate Quote <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
