"use client"

import Image from "next/image"
import { ArrowLeft, ChevronRight, LayoutGrid, List, Search, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import type { PhoneBrand, PhoneModel } from "@/lib/types"

type ModelStepProps = {
  brand: PhoneBrand
  models: PhoneModel[]
  selectedModelId: string
  search: string
  viewMode: "grid" | "list"
  onSearchChange: (query: string) => void
  onViewModeToggle: (mode: "grid" | "list") => void
  onSelectModel: (model: PhoneModel) => void
  onBack: () => void
}

export function ModelStep({
  brand,
  models,
  selectedModelId,
  search,
  viewMode,
  onSearchChange,
  onViewModeToggle,
  onSelectModel,
  onBack,
}: ModelStepProps) {
  return (
    <Card className="rounded-3xl border-zinc-200 shadow-md bg-white overflow-hidden">
      <CardHeader className="border-b border-zinc-100 bg-[#F4F8F8] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold text-[#00B5B5] uppercase tracking-wider flex items-center gap-1">
              <Smartphone className="size-3.5" /> Step 2 of 5 • {brand.name}
            </p>
            <CardTitle className="text-xl font-black text-[#121926] sm:text-2xl mt-0.5">
              Select {brand.name} Model
            </CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-xl border border-zinc-200 bg-white p-1 shadow-2xs">
              <button
                type="button"
                onClick={() => onViewModeToggle("grid")}
                className={`flex size-8 items-center justify-center rounded-lg transition-all ${
                  viewMode === "grid"
                    ? "bg-[#00B5B5] text-white shadow-xs font-bold"
                    : "text-zinc-500 hover:text-black"
                }`}
                title="Grid View"
              >
                <LayoutGrid className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => onViewModeToggle("list")}
                className={`flex size-8 items-center justify-center rounded-lg transition-all ${
                  viewMode === "list"
                    ? "bg-[#00B5B5] text-white shadow-xs font-bold"
                    : "text-zinc-500 hover:text-black"
                }`}
                title="List View"
              >
                <List className="size-4" />
              </button>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onBack}
              className="border-zinc-200 text-zinc-700 hover:bg-zinc-100 rounded-xl text-xs font-bold"
            >
              <ArrowLeft className="mr-1.5 size-3.5" /> Change Brand
            </Button>
          </div>
        </div>

        {/* Model Search */}
        <div className="relative mt-4">
          <Search className="absolute left-3.5 top-3 size-4 text-zinc-400" />
          <Input
            placeholder={`Search ${brand.name} model (e.g. 15 Pro, S24, Note 13)...`}
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 h-11 rounded-xl border-zinc-200 bg-white text-xs font-semibold focus:border-[#00B5B5] focus:ring-2 focus:ring-[#00B5B5]/20"
          />
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-6 space-y-4">
        {models.length === 0 ? (
          <div className="py-12 text-center text-zinc-500">
            <p className="text-sm font-semibold">No models found matching &ldquo;{search}&rdquo;.</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSearchChange("")}
              className="mt-3 text-xs font-bold rounded-xl"
            >
              Clear search
            </Button>
          </div>
        ) : viewMode === "grid" ? (
          /* GRID VIEW */
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3">
            {models.map((model) => {
              const isSelected = selectedModelId === model.id
              return (
                <button
                  key={model.id}
                  onClick={() => onSelectModel(model)}
                  className={`group flex items-center justify-between rounded-3xl border p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#00B5B5] bg-[#E6F7F7]/70 ring-2 ring-[#00B5B5]/30 shadow-md scale-102"
                      : "border-zinc-200 bg-white hover:border-[#00B5B5] hover:shadow-lg hover:-translate-y-1"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-2xl border border-zinc-100 bg-zinc-50 p-1">
                      <Image src={model.imageUrl} alt={model.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="font-black text-[#121926] text-sm group-hover:text-[#00B5B5] transition-colors">
                        {model.name}
                      </p>
                      <p className="text-xs font-extrabold text-[#00B5B5] mt-0.5">
                        Get up to ₹{model.startingPrice.toLocaleString("en-IN")}
                      </p>
                      <span className="text-[10px] font-bold text-zinc-400">{model.year} Series</span>
                    </div>
                  </div>
                  <ChevronRight className="size-4 text-zinc-400 group-hover:text-[#00B5B5] group-hover:translate-x-0.5 transition-all" />
                </button>
              )
            })}
          </div>
        ) : (
          /* LIST VIEW */
          <div className="space-y-2.5">
            {models.map((model) => {
              const isSelected = selectedModelId === model.id
              return (
                <button
                  key={model.id}
                  onClick={() => onSelectModel(model)}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#00B5B5] bg-[#E6F7F7]/70 ring-2 ring-[#00B5B5]/30 shadow-md"
                      : "border-zinc-200 bg-white hover:border-[#00B5B5] hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-xl border border-zinc-100 bg-zinc-50">
                      <Image src={model.imageUrl} alt={model.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="font-extrabold text-[#121926] text-sm">{model.name}</p>
                      <p className="text-xs text-zinc-500 font-medium">
                        {model.variants.length} storage variants · {model.year} Release
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-black text-[#00B5B5]">
                      Up to ₹{model.startingPrice.toLocaleString("en-IN")}
                    </p>
                    <span className="text-[10px] font-bold text-[#121926]">Cashify Guaranteed</span>
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
