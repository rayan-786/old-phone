"use client"

import Image from "next/image"
import { ArrowRight, Check, ShieldCheck, Zap } from "lucide-react"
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
    <Card className="rounded-3xl border border-zinc-200 shadow-xl bg-white text-center p-6 sm:p-10">
      <div className="mx-auto max-w-lg space-y-6">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-[#E6F7F7] text-[#00B5B5] shadow-sm">
          <Check className="size-10 stroke-[3]" />
        </div>

        <div>
          <span className="bg-[#00B5B5] text-white font-extrabold px-3.5 py-1 rounded-full text-xs">
            Booking Confirmed
          </span>
          <h2 className="text-2xl font-black text-[#121926] sm:text-3xl mt-2">
            Doorstep Pickup Scheduled!
          </h2>
          <p className="text-xs text-zinc-500 font-medium mt-1">
            Our certified executive will arrive at your address with instant cash payment ready.
          </p>
        </div>

        {/* Order Receipt Card */}
        <div className="rounded-3xl border border-zinc-200 bg-[#F8FAFA] p-5 text-left space-y-3.5 shadow-xs">
          <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3">
            <span className="text-xs font-bold text-zinc-500">Order Reference ID</span>
            <span className="bg-[#121926] text-[#00B5B5] font-mono font-extrabold px-3 py-1 rounded-lg text-xs">
              {order.orderId}
            </span>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
              <Image src={model.imageUrl} alt={model.name} fill className="object-cover" />
            </div>
            <div>
              <p className="font-black text-[#121926] text-sm">{model.name}</p>
              <p className="text-xs text-zinc-500 font-medium">{variant.label}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
            <div>
              <span className="text-zinc-500 block font-medium">Guaranteed Net Payout</span>
              <span className="font-black text-[#00B5B5] text-lg">
                ₹{order.initialQuote.toLocaleString("en-IN")}
              </span>
            </div>
            <div>
              <span className="text-zinc-500 block font-medium">Scheduled Window</span>
              <span className="font-extrabold text-[#121926]">
                {schedule.date}, {schedule.timeSlot}
              </span>
            </div>
            <div className="col-span-2 border-t border-zinc-200/80 pt-2.5">
              <span className="text-zinc-500 block font-medium">Pickup Address</span>
              <span className="font-semibold text-zinc-700">
                {address.fullAddress}, {address.city} ({address.pincode})
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-[#E6F7F7] border border-[#00B5B5]/20 p-3.5 text-xs text-[#121926] font-medium flex items-center justify-center gap-2">
          <ShieldCheck className="size-4 text-[#00B5B5] shrink-0" />
          <span>DoD 5220.22-M Data Wipe certificate will be issued upon pickup.</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button
            onClick={onTrackOrder}
            className="w-full sm:w-auto bg-[#00B5B5] hover:bg-[#009E9E] text-white font-extrabold px-8 h-11 rounded-xl text-xs shadow-md shadow-[#00B5B5]/20"
          >
            Track Order Status <ArrowRight className="ml-2 size-4" />
          </Button>
          <Button
            variant="outline"
            onClick={onGoHome}
            className="w-full sm:w-auto border-zinc-200 text-xs font-bold rounded-xl h-11"
          >
            Return to Home
          </Button>
        </div>
      </div>
    </Card>
  )
}
