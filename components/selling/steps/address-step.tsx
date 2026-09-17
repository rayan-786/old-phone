"use client"

import { ArrowLeft, ArrowRight, Home as HomeIcon, LocateFixed } from "lucide-react"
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
    <Card className="rounded-3xl border-zinc-200 shadow-sm">
      <CardHeader className="border-b pb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">
              Sell &gt; Pickup Address
            </p>
            <CardTitle className="text-xl font-bold sm:text-2xl mt-0.5">Pickup Address</CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="mr-1 size-4" /> OTP
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-4 sm:p-6 space-y-4">
        {/* Home / Work toggle */}
        <div className="flex gap-2">
          {(["Home", "Work"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => onAddressChange({ type })}
              className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition-all ${
                address.type === type
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                  : "border-zinc-200 bg-white text-zinc-600"
              }`}
            >
              <HomeIcon className="size-3.5" /> {type}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          <label className="block space-y-1 text-xs font-bold text-zinc-700">
            Full Address (House / Flat no, Building, Street, Area)
            <Input
              placeholder="e.g. Flat 402, Green Glen Heights, Saket"
              value={address.fullAddress}
              onChange={(e) => onAddressChange({ fullAddress: e.target.value })}
              className="rounded-xl h-11"
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block space-y-1 text-xs font-bold text-zinc-700">
              Pincode
              <div className="flex gap-2">
                <Input
                  placeholder="Enter 6-digit pincode"
                  value={address.pincode}
                  onChange={(e) => onAddressChange({ pincode: e.target.value })}
                  className="rounded-xl h-11"
                  maxLength={6}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={onDetectLocation}
                  className="h-11 shrink-0 text-xs rounded-xl"
                >
                  <LocateFixed className="size-3.5 mr-1" /> Detect
                </Button>
              </div>
            </label>

            <label className="block space-y-1 text-xs font-bold text-zinc-700">
              City
              <Input
                placeholder="City"
                value={address.city}
                onChange={(e) => onAddressChange({ city: e.target.value })}
                className="rounded-xl h-11"
              />
            </label>
          </div>

          <label className="block space-y-1 text-xs font-bold text-zinc-700">
            Landmark (Optional)
            <Input
              placeholder="Nearby mall, metro station or school"
              value={address.landmark || ""}
              onChange={(e) => onAddressChange({ landmark: e.target.value })}
              className="rounded-xl h-11"
            />
          </label>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="mr-2 size-4" /> Back
          </Button>
          <Button
            disabled={!isValid}
            onClick={onContinue}
            className="bg-emerald-600 hover:bg-emerald-500 font-bold px-7 rounded-xl"
          >
            Continue <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
