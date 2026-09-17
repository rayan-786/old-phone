"use client"

import { ArrowLeft, Search, Smartphone, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import type { PhoneBrand } from "@/lib/types"

type BrandStepProps = {
  brands: PhoneBrand[]
  selectedBrandId: string
  search: string
  onSearchChange: (search: string) => void
  onSelectBrand: (brandId: string) => void
  onBack: () => void
}

export function BrandStep({
  brands,
  selectedBrandId,
  search,
  onSearchChange,
  onSelectBrand,
  onBack,
}: BrandStepProps) {
  const filteredBrands = brands.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <Card className="rounded-3xl border-zinc-200 shadow-md bg-white overflow-hidden">
      <CardHeader className="border-b border-zinc-100 bg-[#F4F8F8] p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-extrabold text-[#00B5B5] uppercase tracking-wider flex items-center gap-1">
              <Smartphone className="size-3.5" /> Step 1 of 5 • Device Selection
            </p>
            <CardTitle className="text-xl font-black text-[#121926] sm:text-2xl mt-0.5">
              Select Your Mobile Brand
            </CardTitle>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onBack}
            className="border-zinc-200 text-zinc-700 hover:bg-zinc-100 rounded-xl text-xs font-bold"
          >
            <ArrowLeft className="mr-1.5 size-3.5" /> Home
          </Button>
        </div>

        <div className="relative mt-4">
          <Search className="absolute left-3.5 top-3 size-4 text-zinc-400" />
          <Input
            placeholder="Search phone brand (e.g. Apple, Samsung, Xiaomi, OnePlus)..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 h-11 rounded-xl border-zinc-200 bg-white text-xs font-semibold focus:border-[#00B5B5] focus:ring-2 focus:ring-[#00B5B5]/20"
          />
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-6 space-y-6">
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4">
          {filteredBrands.map((brand) => {
            const isSelected = selectedBrandId === brand.id
            return (
              <button
                key={brand.id}
                onClick={() => onSelectBrand(brand.id)}
                className={`group relative flex flex-col items-center justify-center rounded-3xl border p-5 text-center transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#00B5B5] bg-[#E6F7F7]/70 ring-2 ring-[#00B5B5]/30 shadow-md scale-102"
                    : "border-zinc-200 bg-white hover:border-[#00B5B5] hover:shadow-lg hover:-translate-y-1"
                }`}
              >
                {isSelected && (
                  <span className="absolute top-2.5 right-2.5 flex size-5 items-center justify-center rounded-full bg-[#00B5B5] text-white">
                    <Check className="size-3" />
                  </span>
                )}
                <span
                  className={`flex size-14 items-center justify-center rounded-2xl text-xl font-black shadow-xs transition-transform group-hover:scale-110 ${brand.tone}`}
                >
                  {brand.mark}
                </span>
                <span className="mt-3 font-extrabold text-[#121926] text-sm group-hover:text-[#00B5B5] transition-colors">
                  {brand.name}
                </span>
                <span className="text-[11px] text-zinc-500 font-medium mt-0.5">
                  {brand.description}
                </span>
              </button>
            )
          })}
        </div>

        <div className="rounded-2xl border border-zinc-200/80 bg-[#F8FAFA] p-4 text-center">
          <p className="text-xs text-zinc-600 font-medium">
            Can&apos;t find your mobile brand?{" "}
            <button type="button" className="font-bold text-[#00B5B5] hover:underline">
              Submit a custom evaluation request →
            </button>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
