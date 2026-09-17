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
    <Card className="rounded-3xl border border-zinc-200 bg-gradient-to-b from-white to-[#F4F8F8] shadow-xl text-center p-6 sm:p-10">
      <div className="mx-auto max-w-md space-y-6">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#E6F7F7] text-[#00B5B5] shadow-xs">
          <Sparkles className="size-8" />
        </div>

        <div className="space-y-2">
          <span className="bg-[#00B5B5] text-white font-extrabold text-xs px-3.5 py-1 rounded-full inline-block">
            Cashify Maximum Price Guarantee
          </span>
          <h2 className="text-2xl font-black text-[#121926] sm:text-3xl">
            Get Up To
          </h2>
          <div className="py-2">
            <p className="text-5xl font-black text-[#00B5B5] tracking-tight">
              ₹{quote.maxPossiblePrice.toLocaleString("en-IN")}*
            </p>
            <p className="text-xs font-bold text-zinc-500 mt-1">for your {model.name}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-left shadow-xs space-y-2">
          <p className="text-xs font-extrabold text-[#121926]">3 Quick Device Condition Questions:</p>
          <p className="text-xs text-zinc-600 leading-relaxed font-medium">
            Answer a few quick questions regarding screen status, body scratches, and original accessories to lock your doorstep payout rate.
          </p>
          <div className="flex items-center gap-2 text-[11px] text-[#00B5B5] font-bold pt-1">
            <CheckCircle2 className="size-4" /> Real-time pricing comparison vs Flipkart & Amazon
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button variant="outline" onClick={onBack} className="border-zinc-200 text-xs font-bold rounded-xl">
            <ArrowLeft className="mr-2 size-4" /> Change Model
          </Button>
          <Button
            onClick={onContinue}
            className="bg-[#00B5B5] hover:bg-[#009E9E] text-white font-extrabold px-8 h-11 rounded-xl text-xs shadow-md shadow-[#00B5B5]/20"
          >
            Start Condition Assessment <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
