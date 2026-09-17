"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowRight, Sparkles, Smartphone, Laptop, Tablet, Watch, ShieldCheck, Zap, Truck, CheckCircle2, TrendingUp, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { PhoneBrand } from "@/lib/types"
import { getCategories, phoneModels } from "@/lib/catalog"

type HomeStepProps = {
  brands: PhoneBrand[]
  onSellClick: () => void
  onSelectBrand: (brandId: string) => void
  onTrackClick: () => void
}

// Popular devices featured on Cashify
const POPULAR_DEVICES = [
  {
    id: "iphone-15-pro",
    name: "Apple iPhone 15 Pro",
    brandId: "apple",
    price: "₹62,500",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=400&q=80",
    tag: "Top Selling",
  },
  {
    id: "iphone-13",
    name: "Apple iPhone 13",
    brandId: "apple",
    price: "₹31,000",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=400&q=80",
    tag: "Highest Demand",
  },
  {
    id: "samsung-s23-ultra",
    name: "Samsung Galaxy S23 Ultra",
    brandId: "samsung",
    price: "₹54,000",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=400&q=80",
    tag: "Best Value",
  },
  {
    id: "oneplus-11",
    name: "OnePlus 11 5G",
    brandId: "oneplus",
    price: "₹28,500",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=400&q=80",
    tag: "Trending",
  },
]

export function HomeStep({
  brands,
  onSellClick,
  onSelectBrand,
  onTrackClick,
}: HomeStepProps) {
  const categories = getCategories()
  const [activeCategory, setActiveCategory] = useState("smartphones")
  const [quickBrandId, setQuickBrandId] = useState("apple")

  const currentCategory = categories.find((c) => c.id === activeCategory) || categories[0]
  const displayBrands = activeCategory === "smartphones" ? brands : currentCategory.popularBrands

  return (
    <div className="space-y-10 font-sans">
      {/* Dynamic Device Category Bar (Cashify Pill Style) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => {
          const isSelected = activeCategory === cat.id
          let IconComponent = Smartphone
          if (cat.id === "laptops") IconComponent = Laptop
          if (cat.id === "tablets") IconComponent = Tablet
          if (cat.id === "smartwatches") IconComponent = Watch

          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2.5 rounded-2xl px-4 py-3 text-xs font-bold transition-all shrink-0 border ${
                isSelected
                  ? "border-[#00B5B5] bg-[#00B5B5] text-white shadow-md shadow-[#00B5B5]/20 scale-102"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-[#00B5B5]/50 hover:bg-[#E6F7F7]/50"
              }`}
            >
              <IconComponent className="size-4" />
              <span>{cat.name}</span>
              {cat.id !== "smartphones" && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[9px] font-extrabold ${
                    isSelected ? "bg-white/20 text-white" : "bg-[#E6F7F7] text-[#00B5B5]"
                  }`}
                >
                  Active
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Cashify Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 sm:p-10 shadow-md">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E6F7F7] border border-[#00B5B5]/30 px-3.5 py-1 text-xs font-bold text-[#00B5B5]">
              <Sparkles className="size-3.5 text-[#00B5B5]" />
              <span>India&apos;s #1 Doorstep Mobile Buyback Platform</span>
            </div>

            <h1 className="text-3xl font-black tracking-tight text-[#121926] sm:text-4xl lg:text-5xl leading-tight">
              Sell Old {currentCategory.name.replace("Mobile Phones", "Phone")} <br />
              <span className="text-[#00B5B5]">Get Instant Cash at Doorstep</span>
            </h1>

            <p className="text-xs text-zinc-600 sm:text-sm leading-relaxed max-w-lg font-medium">
              Free doorstep inspection, instant bank or UPI transfer, and military-grade certified data erasure. Benchmark market offers in 60 seconds.
            </p>

            {/* Quick Valuation Widget inside Hero */}
            <div className="rounded-2xl border border-zinc-200 bg-[#F8FAFA] p-3.5 sm:p-4 space-y-3 max-w-md shadow-xs">
              <p className="text-xs font-extrabold text-[#121926] flex items-center justify-between">
                <span>⚡ Instant Price Check</span>
                <span className="text-[10px] text-[#00B5B5] font-bold">100% Free Doorstep Pickup</span>
              </p>
              <div className="flex gap-2">
                <select
                  value={quickBrandId}
                  onChange={(e) => setQuickBrandId(e.target.value)}
                  className="flex-1 h-11 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-bold text-zinc-800 focus:border-[#00B5B5] focus:outline-none"
                >
                  {brands.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
                <Button
                  onClick={() => onSelectBrand(quickBrandId)}
                  className="bg-[#00B5B5] hover:bg-[#009E9E] text-white font-extrabold px-5 h-11 rounded-xl text-xs shadow-md shadow-[#00B5B5]/20"
                >
                  Get Quote <ArrowRight className="ml-1.5 size-4" />
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-semibold text-zinc-600">
              <span className="flex items-center gap-1.5 text-zinc-800">
                <ShieldCheck className="size-4 text-[#00B5B5]" /> DoD 5220.22-M Safe Wiping
              </span>
              <span className="flex items-center gap-1.5 text-zinc-800">
                <Zap className="size-4 text-[#00B5B5]" /> Same-Day UPI Transfer
              </span>
            </div>
          </div>

          {/* Cashify Live Payout Card Showcase */}
          <div className="lg:col-span-5 relative mx-auto w-full max-w-sm rounded-3xl border border-zinc-200 bg-gradient-to-b from-white to-[#F4F8F8] p-5 shadow-lg">
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="text-zinc-600">Live Valuation Showcase</span>
              <span className="flex items-center gap-1 text-[#00B5B5] bg-[#E6F7F7] px-2.5 py-0.5 rounded-full text-[10px]">
                <TrendingUp className="size-3" /> Live Market Benchmark
              </span>
            </div>

            <div className="mt-4 flex items-center justify-center py-2">
              <div className="relative size-48 overflow-hidden rounded-2xl border-4 border-white shadow-md">
                <Image
                  src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80"
                  alt="OldPhone Device"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 text-center shadow-xs">
              <p className="text-xs font-semibold text-zinc-500">Highest offer credited today (iPhone 13)</p>
              <p className="text-3xl font-black text-[#121926] mt-0.5">₹31,000</p>
              <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#E6F7F7] px-3 py-1 text-[11px] font-extrabold text-[#00B5B5]">
                <CheckCircle2 className="size-3.5" /> Guaranteed +₹1,800 vs Market Avg
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Select Brand Grid (Cashify Iconic Logos) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black text-[#121926]">Select Brand ({currentCategory.name})</h3>
            <p className="text-xs text-zinc-500">Choose manufacturer to calculate your instant cash value</p>
          </div>
          <button
            onClick={onSellClick}
            className="text-xs font-extrabold text-[#00B5B5] hover:underline flex items-center gap-1"
          >
            View All Brands <ArrowRight className="size-3" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-6">
          {displayBrands.slice(0, 6).map((brand) => (
            <button
              key={brand.id}
              onClick={() => onSelectBrand(brand.id)}
              className="group flex flex-col items-center justify-center rounded-3xl border border-zinc-200 bg-white p-5 transition-all hover:-translate-y-1.5 hover:border-[#00B5B5] hover:shadow-xl hover:ring-2 hover:ring-[#00B5B5]/20 cursor-pointer"
            >
              <span
                className={`flex size-14 items-center justify-center rounded-2xl text-xl font-black shadow-xs transition-transform group-hover:scale-110 ${brand.tone}`}
              >
                {brand.mark}
              </span>
              <span className="mt-3 text-xs font-extrabold text-[#121926]">{brand.name}</span>
              <span className="text-[10px] text-zinc-400 font-medium truncate max-w-[110px] mt-0.5">
                {brand.description}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Popular Devices Traded This Week */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black text-[#121926]">Top Traded Devices This Week</h3>
            <p className="text-xs text-zinc-500">Popular models selling at peak market prices</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {POPULAR_DEVICES.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectBrand(item.brandId)}
              className="group rounded-3xl border border-zinc-200 bg-white p-4 transition-all hover:border-[#00B5B5] hover:shadow-xl hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#E6F7F7] px-2.5 py-0.5 text-[10px] font-extrabold text-[#00B5B5]">
                    {item.tag}
                  </span>
                  <div className="flex items-center gap-0.5 text-amber-500 text-[10px] font-bold">
                    <Star className="size-3 fill-amber-400" /> 4.9
                  </div>
                </div>

                <div className="relative mx-auto my-3 size-32 overflow-hidden rounded-2xl">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>

                <h4 className="font-extrabold text-sm text-[#121926] group-hover:text-[#00B5B5] transition-colors">
                  {item.name}
                </h4>
                <p className="text-xs text-zinc-500 mt-0.5">Get payout up to</p>
                <p className="text-xl font-black text-[#121926] mt-0.5">{item.price}</p>
              </div>

              <Button
                onClick={(e) => {
                  e.stopPropagation()
                  onSelectBrand(item.brandId)
                }}
                className="w-full mt-4 bg-[#FFB800] hover:bg-[#FFA000] text-[#121926] font-extrabold text-xs h-9 rounded-xl shadow-xs"
              >
                Sell Now <ArrowRight className="ml-1 size-3.5" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Cashify 3-Step Process Cards */}
      <div className="rounded-3xl border border-zinc-200 bg-gradient-to-r from-zinc-900 to-[#121926] text-white p-6 sm:p-10 shadow-lg">
        <h3 className="text-center text-xl font-black sm:text-2xl mb-2">
          How <span className="text-[#00B5B5]">oldphone</span> Works in 3 Simple Steps
        </h3>
        <p className="text-center text-xs text-zinc-400 mb-8 max-w-md mx-auto">
          Get cash in hand or instant bank payout without stepping out of your home
        </p>

        <div className="grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-zinc-800 bg-white/5 p-5 text-center space-y-2 backdrop-blur-xs">
            <div className="mx-auto flex size-10 items-center justify-center rounded-xl bg-[#00B5B5] font-black text-white text-base">
              1
            </div>
            <h4 className="font-extrabold text-sm text-white">Select Device & Answer Questions</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Choose model, storage, and answer 3 quick condition questions about screen & body.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-white/5 p-5 text-center space-y-2 backdrop-blur-xs">
            <div className="mx-auto flex size-10 items-center justify-center rounded-xl bg-[#00B5B5] font-black text-white text-base">
              2
            </div>
            <h4 className="font-extrabold text-sm text-white">Get Guaranteed Cash Quote</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Our AI engine benchmarks live Cashify & Flipkart market rates for top offer value.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-white/5 p-5 text-center space-y-2 backdrop-blur-xs">
            <div className="mx-auto flex size-10 items-center justify-center rounded-xl bg-[#00B5B5] font-black text-white text-base">
              3
            </div>
            <h4 className="font-extrabold text-sm text-white">Free Pickup & Instant Payment</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Executive tests phone at your doorstep and transfers UPI / Bank cash before leaving.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
