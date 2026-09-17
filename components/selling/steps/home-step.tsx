"use client"

import Image from "next/image"
import { ArrowRight, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { PhoneBrand } from "@/lib/types"

type HomeStepProps = {
  brands: PhoneBrand[]
  onSellClick: () => void
  onSelectBrand: (brandId: string) => void
  onTrackClick: () => void
}

export function HomeStep({
  brands,
  onSellClick,
  onSelectBrand,
  onTrackClick,
}: HomeStepProps) {
  return (
    <div className="space-y-8">
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#063321] via-[#09472e] to-[#042417] p-6 text-white sm:p-10 shadow-xl">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="space-y-5">
            <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-400/30 px-3 py-1 font-semibold">
              #1 Smartphone Buyback & Trade-In
            </Badge>
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl leading-tight">
              Turn Your Old Phone <br />
              <span className="text-emerald-400">Into New Opportunities</span>
            </h2>
            <p className="text-sm text-emerald-100/80 sm:text-base leading-relaxed max-w-lg">
              Get the best instant value for your device with free doorstep pickup, same-day digital
              payment, and a transparent competitor rate guarantee.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                size="lg"
                onClick={onSellClick}
                className="bg-emerald-500 text-black hover:bg-emerald-400 font-bold px-7 rounded-xl shadow-lg shadow-emerald-500/20 transition-all text-base"
              >
                Sell Your Phone <ArrowRight className="ml-2 size-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={onTrackClick}
                className="border-emerald-500/40 text-emerald-200 hover:bg-white/10 rounded-xl"
              >
                Track Existing Order
              </Button>
            </div>
          </div>

          {/* Promo Card Graphics */}
          <div className="relative mx-auto w-full max-w-sm rounded-2xl border border-emerald-400/20 bg-emerald-950/40 p-5 backdrop-blur-md">
            <div className="flex items-center justify-between text-xs text-emerald-300">
              <span>ReCell Certified Guarantee</span>
              <span className="flex items-center gap-1 text-emerald-400 font-medium">
                <Sparkles className="size-3.5" /> High Demand Season
              </span>
            </div>
            <div className="mt-4 flex items-center justify-center py-6">
              <div className="relative size-44 overflow-hidden rounded-2xl border-4 border-emerald-500/30 shadow-2xl shadow-emerald-950">
                <Image
                  src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80"
                  alt="ReCell Phone"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
            <div className="rounded-xl bg-black/40 p-3.5 text-center">
              <p className="text-xs text-emerald-200/70">Average customer payout this week</p>
              <p className="text-2xl font-bold text-white mt-0.5">₹31,000</p>
              <p className="text-[11px] text-emerald-400 font-medium mt-1">
                ✓ Beats competitors by avg. ₹1,500 – ₹2,500
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Brands quick grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-zinc-900">Popular Brands</h3>
          <button
            onClick={onSellClick}
            className="text-xs font-semibold text-emerald-600 hover:underline flex items-center gap-1"
          >
            View All 12 Brands <ArrowRight className="size-3" />
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {brands.slice(0, 6).map((brand) => (
            <button
              key={brand.id}
              onClick={() => onSelectBrand(brand.id)}
              className="flex flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-white p-4 transition-all hover:-translate-y-1 hover:border-emerald-500 hover:shadow-md"
            >
              <span className={`flex size-12 items-center justify-center rounded-xl text-lg font-bold ${brand.tone}`}>
                {brand.mark}
              </span>
              <span className="mt-2 text-xs font-bold text-zinc-800">{brand.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
