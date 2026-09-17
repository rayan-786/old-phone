"use client"

import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { PhoneModel, Quote } from "@/lib/types"

type TeaserStepProps = {
  model: PhoneModel
  quote: Quote
  onContinue: () => void
  onBack: () => void
}

export function TeaserStep({
  model,
  quote,
  onContinue,
  onBack,
}: TeaserStepProps) {
  return (
    <Card className="rounded-3xl border-emerald-200 bg-linear-to-b from-white to-emerald-50/50 shadow-lg text-center p-6 sm:p-10">
      <div className="mx-auto max-w-md space-y-6">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
          <Sparkles className="size-8" />
        </div>

        <div className="space-y-2">
          <Badge className="bg-emerald-600 text-white font-semibold text-xs px-3 py-1">
            Highest Market Valuation
          </Badge>
          <h2 className="text-2xl font-extrabold text-zinc-900 sm:text-3xl">
            Aapke {model.name} ki price
          </h2>
          <div className="py-2">
            <p className="text-sm font-medium text-zinc-500">Up to</p>
            <p className="text-5xl font-black text-emerald-600 tracking-tight">
              ₹{quote.maxPossiblePrice.toLocaleString("en-IN")}*
            </p>
            <p className="text-xs text-zinc-500 mt-1">tak mil sakti hai!</p>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-white p-4 text-left shadow-xs space-y-2">
          <p className="text-xs font-semibold text-zinc-800">Exact value jaan-ne ke liye:</p>
          <p className="text-xs text-zinc-600">
            Hum aapke phone ki screen, body aur accessories ki honest condition check karenge jisse
            pickup ke time koi misunderstanding na ho.
          </p>
          <div className="flex items-center gap-2 text-[11px] text-emerald-700 font-medium pt-1">
            <CheckCircle2 className="size-4" /> Instant recalculation with live market comparison
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="mr-2 size-4" /> Change Variant
          </Button>
          <Button
            onClick={onContinue}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 rounded-xl"
          >
            Check Exact Value Now <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
