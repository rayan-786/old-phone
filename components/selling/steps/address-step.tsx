"use client"

import { ArrowLeft, ArrowRight, Home as HomeIcon, LocateFixed, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import type { PickupAddress } from "@/lib/types"

type AddressStepProps = {
  address: PickupAddress
  onAddressChange: (updates: Partial<PickupAddress>) => void
  onDetectLocation: () => void
  onContinue: () => void
  onBack: () => void
}

export function AddressStep({
  address,
  onAddressChange,
  onDetectLocation,
  onContinue,
  onBack,
}: AddressStepProps) {
  const isValid = Boolean(address.fullAddress.trim() && address.pincode.trim().length === 6)

  return (
    <Card className="rounded-3xl border-zinc-200 shadow-md bg-white overflow-hidden">
      <CardHeader className="border-b border-zinc-100 bg-[#F4F8F8] p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-extrabold text-[#00B5B5] uppercase tracking-wider flex items-center gap-1">
              <MapPin className="size-3.5" /> Doorstep Pickup Location
            </p>
            <CardTitle className="text-xl font-black text-[#121926] sm:text-2xl mt-0.5">
              Where should we collect your phone?
            </CardTitle>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onBack}
            className="border-zinc-200 text-zinc-700 hover:bg-zinc-100 rounded-xl text-xs font-bold"
          >
            <ArrowLeft className="mr-1.5 size-3.5" /> OTP
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-6 space-y-5">
        {/* Home / Work type pills */}
        <div className="flex gap-2">
          {(["Home", "Work"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => onAddressChange({ type })}
              className={`flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-extrabold transition-all cursor-pointer ${
                address.type === type
                  ? "border-[#00B5B5] bg-[#E6F7F7] text-[#00B5B5] shadow-xs"
                  : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
              }`}
            >
              <HomeIcon className="size-3.5" /> {type} Address
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <label className="block space-y-1 text-xs font-extrabold text-[#121926]">
            Flat / House No., Building Name & Street Area
            <Input
              placeholder="e.g. Flat 402, Green Glen Heights, Saket Block C"
              value={address.fullAddress}
              onChange={(e) => onAddressChange({ fullAddress: e.target.value })}
              className="rounded-xl h-11 border-zinc-200 bg-white text-xs font-semibold focus:border-[#00B5B5] focus:ring-2 focus:ring-[#00B5B5]/20"
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block space-y-1 text-xs font-extrabold text-[#121926]">
              Pincode
              <div className="flex gap-2">
                <Input
                  placeholder="6-digit pincode"
                  value={address.pincode}
                  onChange={(e) => onAddressChange({ pincode: e.target.value })}
                  className="rounded-xl h-11 border-zinc-200 bg-white text-xs font-semibold focus:border-[#00B5B5] focus:ring-2 focus:ring-[#00B5B5]/20"
                  maxLength={6}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={onDetectLocation}
                  className="h-11 shrink-0 text-xs font-bold rounded-xl border-zinc-200 hover:border-[#00B5B5] hover:text-[#00B5B5]"
                >
                  <LocateFixed className="size-3.5 mr-1 text-[#00B5B5]" /> Auto Detect
                </Button>
              </div>
            </label>

            <label className="block space-y-1 text-xs font-extrabold text-[#121926]">
              City / Metro Region
              <Input
                placeholder="City"
                value={address.city}
                onChange={(e) => onAddressChange({ city: e.target.value })}
                className="rounded-xl h-11 border-zinc-200 bg-white text-xs font-semibold focus:border-[#00B5B5] focus:ring-2 focus:ring-[#00B5B5]/20"
              />
            </label>
          </div>

          <label className="block space-y-1 text-xs font-extrabold text-[#121926]">
            Landmark (Optional)
            <Input
              placeholder="Nearby metro station, mall, or school"
              value={address.landmark || ""}
              onChange={(e) => onAddressChange({ landmark: e.target.value })}
              className="rounded-xl h-11 border-zinc-200 bg-white text-xs font-semibold focus:border-[#00B5B5] focus:ring-2 focus:ring-[#00B5B5]/20"
            />
          </label>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
          <Button variant="outline" onClick={onBack} className="border-zinc-200 text-xs font-bold rounded-xl">
            <ArrowLeft className="mr-2 size-4" /> Back
          </Button>
          <Button
            disabled={!isValid}
            onClick={onContinue}
            className="bg-[#00B5B5] hover:bg-[#009E9E] disabled:opacity-50 text-white font-extrabold px-8 h-11 rounded-xl text-xs shadow-md shadow-[#00B5B5]/20"
          >
            Select Pickup Slot <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
