"use client"

import { ArrowLeft, ArrowRight, Check, Smartphone } from "lucide-react"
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
    { key: "charger" as const, label: "Original Charger", note: "Working official power adapter", bonus: "+₹500 Value" },
    { key: "cable" as const, label: "Official USB Cable", note: "Undamaged original charging cord", bonus: "+₹300 Value" },
    { key: "box" as const, label: "Original Box", note: "Matching IMEI sticker on packaging box", bonus: "+₹500 Value" },
    { key: "invoice" as const, label: "Valid Bill / Purchase Invoice", note: "Store invoice or tax bill", bonus: "+₹800 Value" },
  ]

  return (
    <Card className="rounded-3xl border-zinc-200 shadow-md bg-white overflow-hidden">
      <CardHeader className="border-b border-zinc-100 bg-[#F4F8F8] p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-extrabold text-[#00B5B5] uppercase tracking-wider flex items-center gap-1">
              <Smartphone className="size-3.5" /> Condition Assessment • 3 of 3
            </p>
            <CardTitle className="text-xl font-black text-[#121926] sm:text-2xl mt-0.5">
              Available Original Accessories
            </CardTitle>
          </div>
          <span className="text-xs font-bold text-zinc-500 bg-white px-3 py-1 rounded-full border border-zinc-200">
            100% Complete
          </span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-200/80">
          <div className="h-full bg-[#00B5B5] rounded-full w-[100%] transition-all duration-300" />
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-6 space-y-6">
        <h3 className="text-base font-black text-[#121926]">
          Which original accessories do you have for your {model.name}?
        </h3>
        <div className="space-y-3">
          {items.map((item) => {
            const checked = accessories[item.key]
            return (
              <label
                key={item.key}
                onClick={() => onToggleAccessory(item.key, !checked)}
                className={`flex cursor-pointer items-center justify-between rounded-3xl border p-4.5 transition-all ${
                  checked
                    ? "border-[#00B5B5] bg-[#E6F7F7]/60 ring-2 ring-[#00B5B5]/20 shadow-xs"
                    : "border-zinc-200 bg-white hover:border-[#00B5B5] hover:bg-zinc-50/50"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex size-6 items-center justify-center rounded-lg border transition-colors ${
                      checked ? "border-[#00B5B5] bg-[#00B5B5] text-white" : "border-zinc-300 bg-white"
                    }`}
                  >
                    {checked && <Check className="size-4 stroke-[3]" />}
                  </div>
                  <div>
                    <p className="font-extrabold text-[#121926] text-sm">{item.label}</p>
                    <p className="text-xs text-zinc-500 font-medium mt-0.5">{item.note}</p>
                  </div>
                </div>
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full ${
                    checked
                      ? "bg-[#00B5B5] text-white font-extrabold shadow-2xs"
                      : "bg-zinc-100 text-zinc-500"
                  }`}
                >
                  {checked ? `Included (${item.bonus})` : "Not Available"}
                </span>
              </label>
            )
          })}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
          <Button variant="outline" onClick={onBack} className="border-zinc-200 text-xs font-bold rounded-xl">
            <ArrowLeft className="mr-2 size-4" /> Back
          </Button>
          <Button
            onClick={onContinue}
            className="bg-[#00B5B5] hover:bg-[#009E9E] text-white font-extrabold px-8 h-11 rounded-xl text-xs shadow-md shadow-[#00B5B5]/20"
          >
            Calculate Cashify Valuation <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
