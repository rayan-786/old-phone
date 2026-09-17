"use client"

import Image from "next/image"
import { ArrowLeft, ChevronRight, LayoutGrid, List, Search } from "lucide-react"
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
    <Card className="rounded-3xl border-zinc-200 shadow-sm">
      <CardHeader className="border-b pb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">
              Sell &gt; {brand.name} &gt; Select Model
            </p>
            <CardTitle className="text-xl font-bold sm:text-2xl mt-0.5">
              Select {brand.name} Model
            </CardTitle>
          </div>
          <div className="flex items-center gap-2">
            {/* User requested: Grid & Flex / List toggle */}
            <div className="flex items-center rounded-xl border border-zinc-200 bg-zinc-100 p-1">
              <button
                type="button"
                onClick={() => onViewModeToggle("grid")}
                className={`flex size-8 items-center justify-center rounded-lg transition-all ${
                  viewMode === "grid"
                    ? "bg-white text-emerald-700 shadow-xs font-bold"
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
                    ? "bg-white text-emerald-700 shadow-xs font-bold"
                    : "text-zinc-500 hover:text-black"
                }`}
                title="List / Flex View"
              >
                <List className="size-4" />
              </button>
            </div>
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="mr-1 size-4" /> Brands
            </Button>
          </div>
        </div>

        {/* Model Search */}
        <div className="relative mt-4">
          <Search className="absolute left-3.5 top-3 size-4 text-zinc-400" />
          <Input
            placeholder={`Search ${brand.name} models (e.g. 15, 14, 13)...`}
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 h-10 rounded-xl"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 sm:p-6">
        {models.length === 0 ? (
          <div className="py-12 text-center text-zinc-500">
            <p>No models found for &ldquo;{search}&rdquo;.</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSearchChange("")}
              className="mt-3"
            >
              Clear search
            </Button>
          </div>
        ) : viewMode === "grid" ? (
          /* GRID VIEW */
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {models.map((model) => {
              const isSelected = selectedModelId === model.id
              return (
                <button
                  key={model.id}
                  onClick={() => onSelectModel(model)}
                  className={`group flex items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? "border-emerald-500 bg-emerald-50/50 ring-2 ring-emerald-500/20"
                      : "border-zinc-200 bg-white hover:border-emerald-400 hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border bg-zinc-100">
                      <Image src={model.imageUrl} alt={model.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-zinc-900 text-sm group-hover:text-emerald-700">
                        {model.name}
                      </p>
                      <p className="text-xs font-semibold text-emerald-600 mt-0.5">
                        From ₹{model.startingPrice.toLocaleString("en-IN")}
                      </p>
                      <p className="text-[10px] text-zinc-400">{model.year} Release</p>
                    </div>
                  </div>
                  <ChevronRight className="size-4 text-zinc-400 group-hover:text-emerald-600" />
                </button>
              )
            })}
          </div>
        ) : (
          /* FLEX / LIST VIEW */
          <div className="space-y-2">
            {models.map((model) => {
              const isSelected = selectedModelId === model.id
              return (
                <button
                  key={model.id}
                  onClick={() => onSelectModel(model)}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all ${
                    isSelected
                      ? "border-emerald-500 bg-emerald-50/60 ring-2 ring-emerald-500/20"
                      : "border-zinc-200 bg-white hover:border-emerald-400 hover:shadow-xs"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-xl border bg-zinc-100">
                      <Image src={model.imageUrl} alt={model.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-zinc-900 text-sm">{model.name}</p>
                      <p className="text-xs text-zinc-500">
                        {model.variants.length} storage options · {model.year}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-emerald-600">
                      From ₹{model.startingPrice.toLocaleString("en-IN")}
                    </p>
                    <span className="text-[10px] text-zinc-400">Live offer</span>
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
