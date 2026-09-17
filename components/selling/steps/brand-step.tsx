"use client"

import { ArrowLeft, Search } from "lucide-react"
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
    <Card className="rounded-3xl border-zinc-200 shadow-sm">
      <CardHeader className="border-b pb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">Step 1 of 6</p>
            <CardTitle className="text-xl font-bold sm:text-2xl mt-0.5">Select Brand</CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="mr-1 size-4" /> Home
          </Button>
        </div>

        <div className="relative mt-4">
          <Search className="absolute left-3.5 top-3 size-4 text-zinc-400" />
          <Input
            placeholder="Search your phone brand (e.g. Apple, Samsung, Xiaomi)..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 h-10 rounded-xl"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 sm:p-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {filteredBrands.map((brand) => {
            const isSelected = selectedBrandId === brand.id
            return (
              <button
                key={brand.id}
                onClick={() => onSelectBrand(brand.id)}
                className={`flex flex-col items-center justify-center rounded-2xl border p-5 text-center transition-all ${
                  isSelected
                    ? "border-emerald-500 bg-emerald-50/60 ring-2 ring-emerald-500/20 shadow-sm"
                    : "border-zinc-200 bg-white hover:border-emerald-400 hover:shadow-sm"
                }`}
              >
                <span className={`flex size-14 items-center justify-center rounded-2xl text-xl font-bold shadow-xs ${brand.tone}`}>
                  {brand.mark}
                </span>
                <span className="mt-3 font-bold text-zinc-900 text-sm">{brand.name}</span>
                <span className="text-[11px] text-zinc-500 mt-0.5">{brand.description}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-zinc-500">
            Can&apos;t find your brand?{" "}
            <button type="button" className="font-semibold text-emerald-600 hover:underline">
              Request a model →
            </button>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
