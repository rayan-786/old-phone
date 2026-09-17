"use client"

import { ArrowLeft, ArrowRight, Check, HelpCircle, Smartphone } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { PhoneBrand, PhoneModel } from "@/lib/types"

type VariantStepProps = {
  brand: PhoneBrand
  model: PhoneModel
  selectedVariantId: string
  onSelectVariant: (variantId: string) => void
  onContinue: () => void
  onBack: () => void
}

export function VariantStep({
  brand,
  model,
  selectedVariantId,
  onSelectVariant,
  onContinue,
  onBack,
}: VariantStepProps) {
  return (
    <Card className="rounded-3xl border-zinc-200 shadow-md bg-white overflow-hidden">
      <CardHeader className="border-b border-zinc-100 bg-[#F4F8F8] p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-extrabold text-[#00B5B5] uppercase tracking-wider flex items-center gap-1">
              <Smartphone className="size-3.5" /> Step 3 of 5 • {model.name}
            </p>
            <CardTitle className="text-xl font-black text-[#121926] sm:text-2xl mt-0.5">
              Select Storage Variant
            </CardTitle>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onBack}
            className="border-zinc-200 text-zinc-700 hover:bg-zinc-100 rounded-xl text-xs font-bold"
          >
            <ArrowLeft className="mr-1.5 size-3.5" /> Back to Models
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-6 space-y-6">
        <div className="grid gap-3.5 sm:grid-cols-2">
          {model.variants.map((variant) => {
            const isSelected = selectedVariantId === variant.id
            return (
              <button
                key={variant.id}
                onClick={() => onSelectVariant(variant.id)}
                className={`flex items-center justify-between rounded-3xl border p-4.5 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#00B5B5] bg-[#E6F7F7]/70 ring-2 ring-[#00B5B5]/30 shadow-md scale-102"
                    : "border-zinc-200 bg-white hover:border-[#00B5B5] hover:shadow-md"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex size-6 items-center justify-center rounded-lg border transition-colors ${
                      isSelected
                        ? "border-[#00B5B5] bg-[#00B5B5] text-white"
                        : "border-zinc-300 bg-white"
                    }`}
                  >
                    {isSelected && <Check className="size-4 stroke-[3]" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-[#121926] text-base">{variant.label}</span>
                      {variant.popular && (
                        <span className="bg-[#E6F7F7] text-[#00B5B5] font-extrabold px-2 py-0.5 rounded-full text-[10px]">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 font-medium mt-0.5">Standard Indian RAM/Storage</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-[#00B5B5]">
                    From ₹{variant.basePrice.toLocaleString("en-IN")}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        <div className="rounded-2xl border border-zinc-200/80 bg-[#F8FAFA] p-3.5 text-xs text-zinc-600 flex items-center justify-between">
          <span className="flex items-center gap-2 font-medium">
            <HelpCircle className="size-4 text-[#00B5B5]" />
            Not sure about RAM/Storage? Check in <strong>Settings &gt; About Phone</strong> on your device.
          </span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
          <Button
            variant="outline"
            onClick={onBack}
            className="border-zinc-200 rounded-xl text-xs font-bold"
          >
            <ArrowLeft className="mr-2 size-4" /> Back
          </Button>
          <Button
            onClick={onContinue}
            className="bg-[#00B5B5] hover:bg-[#009E9E] text-white font-extrabold px-8 h-11 rounded-xl text-xs shadow-md shadow-[#00B5B5]/20"
          >
            Evaluate Condition <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
