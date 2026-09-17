"use client"

import { ArrowLeft, CalendarDays, Clock3, PackageCheck, Truck } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { PickupSchedule } from "@/lib/types"

type ScheduleStepProps = {
  schedule: PickupSchedule
  onScheduleChange: (updates: Partial<PickupSchedule>) => void
  onConfirm: () => void
  onBack: () => void
}

export function ScheduleStep({
  schedule,
  onScheduleChange,
  onConfirm,
  onBack,
}: ScheduleStepProps) {
  const dates = ["Mon 5 Mar", "Tue 6 Mar", "Wed 7 Mar", "Thu 8 Mar", "Fri 9 Mar"]
  const timeSlots = ["9 AM - 12 PM", "12 PM - 3 PM", "3 PM - 6 PM", "6 PM - 9 PM"]

  return (
    <Card className="rounded-3xl border-zinc-200 shadow-md bg-white overflow-hidden">
      <CardHeader className="border-b border-zinc-100 bg-[#F4F8F8] p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-extrabold text-[#00B5B5] uppercase tracking-wider flex items-center gap-1">
              <CalendarDays className="size-3.5" /> Doorstep Pickup Schedule
            </p>
            <CardTitle className="text-xl font-black text-[#121926] sm:text-2xl mt-0.5">
              Select Pickup Date & Slot
            </CardTitle>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onBack}
            className="border-zinc-200 text-zinc-700 hover:bg-zinc-100 rounded-xl text-xs font-bold"
          >
            <ArrowLeft className="mr-1.5 size-3.5" /> Address
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-6 space-y-6">
        {/* Select Pickup Date */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-wider text-zinc-500 mb-2.5">
            Select Preferred Date (Free Pickup)
          </h4>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {dates.map((date) => {
              const isSelected = schedule.date === date
              return (
                <button
                  key={date}
                  type="button"
                  onClick={() => onScheduleChange({ date })}
                  className={`flex flex-col items-center justify-center rounded-3xl border p-3.5 text-center transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#00B5B5] bg-[#E6F7F7] ring-2 ring-[#00B5B5]/30 font-extrabold text-[#121926] shadow-xs scale-102"
                      : "border-zinc-200 bg-white hover:border-[#00B5B5] text-zinc-700 hover:bg-zinc-50"
                  }`}
                >
                  <CalendarDays className="size-4 text-[#00B5B5] mb-1" />
                  <span className="text-xs font-extrabold">{date}</span>
                  <span className="text-[10px] text-zinc-400 font-bold mt-0.5">Free Doorstep</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Select Time Slot */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-wider text-zinc-500 mb-2.5">
            Select Convenient Time Window
          </h4>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {timeSlots.map((slot) => {
              const isSelected = schedule.timeSlot === slot
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => onScheduleChange({ timeSlot: slot })}
                  className={`flex flex-col items-center justify-center rounded-3xl border p-3.5 text-center transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#00B5B5] bg-[#E6F7F7] ring-2 ring-[#00B5B5]/30 font-extrabold text-[#121926] shadow-xs scale-102"
                      : "border-zinc-200 bg-white hover:border-[#00B5B5] text-zinc-700 hover:bg-zinc-50"
                  }`}
                >
                  <Clock3 className="size-4 text-[#00B5B5] mb-1" />
                  <span className="text-xs font-extrabold">{slot}</span>
                  <span className="bg-[#00B5B5] text-white font-extrabold px-2 py-0.5 rounded-full text-[9px] mt-1 shadow-2xs">
                    Slot Available
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200/80 bg-[#F8FAFA] p-4 text-xs text-zinc-600 flex items-center gap-3">
          <Truck className="size-5 text-[#00B5B5] shrink-0" />
          <span className="font-medium">
            Our certified doorstep agent will evaluate the device at your home and release instant payment to your UPI / Bank account on the spot.
          </span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
          <Button variant="outline" onClick={onBack} className="border-zinc-200 text-xs font-bold rounded-xl">
            <ArrowLeft className="mr-2 size-4" /> Back
          </Button>
          <Button
            onClick={onConfirm}
            className="bg-[#00B5B5] hover:bg-[#009E9E] text-white font-extrabold px-8 h-11 rounded-xl shadow-md shadow-[#00B5B5]/20 text-xs"
          >
            Confirm Doorstep Booking <PackageCheck className="ml-2 size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
