"use client"

import Image from "next/image"
import { ArrowRight, Check } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Lead, PhoneModel, PhoneVariant, PickupAddress, PickupSchedule } from "@/lib/types"

type ConfirmationStepProps = {
  order: Lead
  model: PhoneModel
  variant: PhoneVariant
  address: PickupAddress
  schedule: PickupSchedule
  onTrackOrder: () => void
  onGoHome: () => void
}

export function ConfirmationStep({
  order,
  model,
  variant,
  address,
  schedule,
  onTrackOrder,
  onGoHome,
}: ConfirmationStepProps) {
  return (
    <Card className="rounded-3xl border-zinc-200 shadow-xl text-center p-6 sm:p-10">
      <div className="mx-auto max-w-lg space-y-6">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <Check className="size-10 stroke-[3]" />
        </div>

        <div>
          <h2 className="text-2xl font-black text-zinc-900 sm:text-3xl">Pickup Scheduled!</h2>
          <p className="text-xs text-zinc-500 mt-1">
            Your request has been confirmed. Our local partner will contact you shortly.
          </p>
        </div>

        {/* Order Receipt Card */}
        <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-5 text-left space-y-3">
          <div className="flex items-center justify-between border-b pb-3">
            <span className="text-xs text-zinc-500">Order Reference</span>
            <Badge className="bg-emerald-600 text-white font-mono font-bold">
              {order.orderId}
            </Badge>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border bg-white">
              <Image src={model.imageUrl} alt={model.name} fill className="object-cover" />
            </div>
            <div>
              <p className="font-bold text-zinc-900 text-sm">{model.name}</p>
              <p className="text-xs text-zinc-500">{variant.label}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
            <div>
              <span className="text-zinc-400 block">Estimated Offer</span>
              <span className="font-bold text-emerald-700 text-base">
                ₹{order.initialQuote.toLocaleString("en-IN")}
              </span>
            </div>
            <div>
              <span className="text-zinc-400 block">Slot</span>
              <span className="font-bold text-zinc-800">
                {schedule.date}, {schedule.timeSlot}
              </span>
            </div>
            <div className="col-span-2">
              <span className="text-zinc-400 block">Pickup Location</span>
              <span className="font-medium text-zinc-700">
                {address.fullAddress}, {address.city} ({address.pincode})
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button
            onClick={onTrackOrder}
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 font-bold px-7 rounded-xl"
          >
            Track Your Order <ArrowRight className="ml-2 size-4" />
          </Button>
          <Button
            variant="outline"
            onClick={onGoHome}
            className="w-full sm:w-auto rounded-xl"
          >
            Continue to Home
          </Button>
        </div>
      </div>
    </Card>
  )
}
