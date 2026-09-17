"use client"

import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck, Truck, Zap } from "lucide-react"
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
    <Card className="rounded-3xl border-zinc-200 shadow-lg overflow-hidden">
      <CardHeader className="bg-linear-to-r from-emerald-900 to-emerald-950 text-white p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-emerald-300 uppercase tracking-wider">
              Sell &gt; {model.name} &gt; Estimated Value
            </p>
            <CardTitle className="text-2xl font-black mt-1">Your Estimated Offer</CardTitle>
          </div>
          <Badge className="bg-emerald-400 text-black font-bold">
            {quote.confidence}
          </Badge>
        </div>

        <div className="mt-6 flex flex-wrap items-baseline gap-4">
          <p className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
            ₹{quote.amount.toLocaleString("en-IN")}
          </p>
          <span className="text-xs text-emerald-200/80">
            (Typical range: {quote.range})
          </span>
        </div>

        {/* Competitor Benchmark Comparison Card */}
        <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur-md text-xs sm:grid-cols-3">
          <div>
            <span className="text-emerald-200/70 block">Market Reference</span>
            <span className="text-base font-bold text-white mt-0.5 block">
              ₹{marketComparison.referencePrice.toLocaleString("en-IN")}
            </span>
            <span className="text-[10px] text-emerald-300">Avg. other platforms</span>
          </div>
          <div>
            <span className="text-emerald-200/70 block">You Gain With Us</span>
            <span className="text-base font-bold text-emerald-300 mt-0.5 block">
              +₹{marketComparison.savings.toLocaleString("en-IN")}
            </span>
            <span className="text-[10px] text-emerald-300">Quick pickup bonus</span>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <span className="text-emerald-200/70 block">Payment Mode</span>
            <span className="text-base font-bold text-white mt-0.5 block">Instant UPI / Bank</span>
            <span className="text-[10px] text-emerald-300">At time of pickup</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-6 space-y-6">
        {/* Live Marketplace Comparison */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              Live Market Price Comparison
            </h4>
            <span className="text-xs text-emerald-600 font-semibold">
              Checked 2 mins ago
            </span>
          </div>
          <div className="divide-y rounded-2xl border border-zinc-200 bg-zinc-50/50">
            {marketComparison.listings.map((item) => (
              <div key={item.marketplace} className="flex items-center justify-between p-3.5 text-sm">
                <span className="font-semibold text-zinc-700">{item.marketplace}</span>
                <div className="text-right">
                  <span className="font-bold text-zinc-900">
                    ₹{item.price.toLocaleString("en-IN")}
                  </span>
                  <span className="block text-[10px] text-zinc-400">{item.status}</span>
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between p-3.5 bg-emerald-50 text-sm font-bold text-emerald-900">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-emerald-600" /> ReCell Offer (Your Net Cash)
              </span>
              <span className="text-base text-emerald-700 font-extrabold">
                ₹{quote.amount.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>

        {/* Trust Highlights */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs font-medium text-zinc-600">
          <div className="rounded-xl border p-3">
            <Truck className="mx-auto size-4 text-emerald-600 mb-1" />
            <span>Free Doorstep Pickup</span>
          </div>
          <div className="rounded-xl border p-3">
            <ShieldCheck className="mx-auto size-4 text-emerald-600 mb-1" />
            <span>Safe & Secure Transfer</span>
          </div>
          <div className="rounded-xl border p-3">
            <Zap className="mx-auto size-4 text-emerald-600 mb-1" />
            <span>No Hidden Charges</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="mr-2 size-4" /> Back
          </Button>
          <Button
            onClick={onContinue}
            className="bg-emerald-600 hover:bg-emerald-500 font-bold px-8 rounded-xl shadow-md"
          >
            Looks Good <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
