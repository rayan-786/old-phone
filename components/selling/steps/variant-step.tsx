"use client"

import { ArrowLeft, ArrowRight, Check, HelpCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { PhoneBrand, PhoneModel, PhoneVariant } from "@/lib/types"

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
    <Card className="rounded-3xl border-zinc-200 shadow-sm">
      <CardHeader className="border-b pb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">
              Sell &gt; {brand.name} &gt; {model.name} &gt; Select Variant
            </p>
            <CardTitle className="text-xl font-bold sm:text-2xl mt-0.5">Select Variant</CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="mr-1 size-4" /> Models
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-4 sm:p-6 space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          {model.variants.map((variant) => {
            const isSelected = selectedVariantId === variant.id
            return (
              <button
                key={variant.id}
                onClick={() => onSelectVariant(variant.id)}
                className={`flex items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? "border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-500/30"
                    : "border-zinc-200 bg-white hover:border-emerald-400"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex size-5 items-center justify-center rounded-md border ${
                      isSelected
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-zinc-300"
                    }`}
                  >
                    {isSelected && <Check className="size-3.5 stroke-[3]" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-zinc-900 text-base">{variant.label}</span>
                      {variant.popular && (
                        <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 text-[10px]">
                          Popular
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 mt-0.5">Base storage for Indian market</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-emerald-700">
                    From ₹{variant.basePrice.toLocaleString("en-IN")}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-600 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <HelpCircle className="size-4 text-zinc-400" />
            Not sure about your variant? Check in <strong>Settings &gt; About Phone</strong>
          </span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="mr-2 size-4" /> Back
          </Button>
          <Button
            onClick={onContinue}
            className="bg-emerald-600 hover:bg-emerald-500 font-bold px-7 rounded-xl"
          >
            Continue <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
