"use client"

import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck, Truck, Zap, Award, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { MarketComparison, PhoneModel, Quote } from "@/lib/types"

type EstimateStepProps = {
  model: PhoneModel
  quote: Quote
  marketComparison: MarketComparison
  onContinue: () => void
  onBack: () => void
}

export function EstimateStep({
  model,
  quote,
  marketComparison,
  onContinue,
  onBack,
}: EstimateStepProps) {
  return (
    <Card className="rounded-3xl border-zinc-200 shadow-xl overflow-hidden bg-white text-zinc-900">
      <CardHeader className="bg-gradient-to-b from-[#E6F7F7] to-white border-b border-[#00B5B5]/20 p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-extrabold text-[#00B5B5] uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="size-3.5" /> Cashify Calculated Valuation
            </p>
            <CardTitle className="text-2xl font-black mt-1 text-[#121926]">
              Net Cash Payout Offer ({model.name})
            </CardTitle>
          </div>
          <span className="bg-[#00B5B5] text-white font-extrabold px-3 py-1 rounded-full text-xs shadow-xs">
            {quote.confidence}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-baseline gap-3">
          <p className="text-4xl font-black tracking-tight text-[#121926] sm:text-5xl">
            ₹{quote.amount.toLocaleString("en-IN")}
          </p>
          <span className="text-xs text-zinc-500 font-bold">
            (Guaranteed Price Range: {quote.range})
          </span>
        </div>

        {/* Competitor Benchmark Comparison Card */}
        <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-white border border-zinc-200 p-4 text-xs sm:grid-cols-3 shadow-xs">
          <div>
            <span className="text-zinc-500 block font-medium">Market Average</span>
            <span className="text-base font-extrabold text-[#121926] mt-0.5 block">
              ₹{marketComparison.referencePrice.toLocaleString("en-IN")}
            </span>
            <span className="text-[10px] text-zinc-400 font-medium">Avg competitor buyback</span>
          </div>
          <div>
            <span className="text-zinc-500 block font-medium">Extra Cash With Us</span>
            <span className="text-base font-black text-[#00B5B5] mt-0.5 block">
              +₹{marketComparison.savings.toLocaleString("en-IN")}
            </span>
            <span className="text-[10px] text-[#00B5B5] font-extrabold">Instant Doorstep Bonus</span>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <span className="text-zinc-500 block font-medium">Payout Method</span>
            <span className="text-base font-extrabold text-[#121926] mt-0.5 block">Instant UPI / Bank</span>
            <span className="text-[10px] text-[#00B5B5] font-extrabold">Paid before agent leaves</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-6 space-y-6">
        {/* Live Marketplace Comparison */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-zinc-500">
              Live Competitor Rate Benchmark
            </h4>
            <span className="text-xs text-[#00B5B5] font-extrabold">
              Verified Synced Rates
            </span>
          </div>
          <div className="divide-y divide-zinc-100 rounded-2xl border border-zinc-200 bg-zinc-50/50">
            {marketComparison.listings.map((item) => (
              <div key={item.marketplace} className="flex items-center justify-between p-3.5 text-xs font-semibold">
                <span className="text-zinc-700">{item.marketplace}</span>
                <div className="text-right">
                  <span className="font-extrabold text-zinc-900">
                    ₹{item.price.toLocaleString("en-IN")}
                  </span>
                  <span className="block text-[10px] text-zinc-400 font-medium">{item.status}</span>
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between p-3.5 bg-[#E6F7F7] text-xs font-extrabold text-[#121926]">
              <span className="flex items-center gap-1.5 text-[#00B5B5]">
                <CheckCircle2 className="size-4" /> oldphone Net Guaranteed Doorstep Cash
              </span>
              <span className="text-base text-[#00B5B5] font-black">
                ₹{quote.amount.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>

        {/* Trust Highlights */}
        <div className="grid grid-cols-3 gap-2.5 text-center text-xs font-semibold text-zinc-700">
          <div className="rounded-2xl border border-zinc-200 bg-[#F8FAFA] p-3">
            <Truck className="mx-auto size-4 text-[#00B5B5] mb-1" />
            <span className="font-bold">Free Home Pickup</span>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-[#F8FAFA] p-3">
            <ShieldCheck className="mx-auto size-4 text-[#00B5B5] mb-1" />
            <span className="font-bold">Certified DoD Wipe</span>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-[#F8FAFA] p-3">
            <Zap className="mx-auto size-4 text-[#00B5B5] mb-1" />
            <span className="font-bold">Instant Payout</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
          <Button variant="outline" onClick={onBack} className="border-zinc-200 rounded-xl text-xs font-bold">
            <ArrowLeft className="mr-2 size-4" /> Re-assess Condition
          </Button>
          <Button
            onClick={onContinue}
            className="bg-[#00B5B5] hover:bg-[#009E9E] text-white font-extrabold px-8 h-11 rounded-xl shadow-md shadow-[#00B5B5]/20 text-xs"
          >
            Accept Valuation & Schedule Pickup <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
