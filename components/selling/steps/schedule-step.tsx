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
    <Card className="rounded-3xl border-zinc-200 shadow-sm">
      <CardHeader className="border-b pb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">
              Sell &gt; Schedule Pickup
            </p>
            <CardTitle className="text-xl font-bold sm:text-2xl mt-0.5">Schedule Pickup</CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="mr-1 size-4" /> Address
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-4 sm:p-6 space-y-6">
        {/* Select Pickup Date */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2.5">
            Select Pickup Date
          </h4>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {dates.map((date) => {
              const isSelected = schedule.date === date
              return (
                <button
                  key={date}
                  type="button"
                  onClick={() => onScheduleChange({ date })}
                  className={`flex flex-col items-center justify-center rounded-2xl border p-3.5 text-center transition-all ${
                    isSelected
                      ? "border-emerald-500 bg-emerald-50/80 ring-2 ring-emerald-500/20 font-bold text-emerald-900"
                      : "border-zinc-200 bg-white hover:border-emerald-400 text-zinc-700"
                  }`}
                >
                  <CalendarDays className="size-4 text-emerald-600 mb-1" />
                  <span className="text-xs font-bold">{date}</span>
                  <span className="text-[10px] text-zinc-400 mt-0.5">Free slot</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Select Time Slot */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2.5">
            Select Time Slot
          </h4>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {timeSlots.map((slot) => {
              const isSelected = schedule.timeSlot === slot
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => onScheduleChange({ timeSlot: slot })}
                  className={`flex flex-col items-center justify-center rounded-2xl border p-3 text-center transition-all ${
                    isSelected
                      ? "border-emerald-500 bg-emerald-50/80 ring-2 ring-emerald-500/20 font-bold text-emerald-900"
                      : "border-zinc-200 bg-white hover:border-emerald-400 text-zinc-700"
                  }`}
                >
                  <Clock3 className="size-4 text-emerald-600 mb-1" />
                  <span className="text-xs font-bold">{slot}</span>
                  <Badge className="bg-emerald-100 text-emerald-800 border-0 text-[9px] mt-1">
                    Available
                  </Badge>
                </button>
              )
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-600 flex items-center gap-2">
          <Truck className="size-5 text-emerald-600 shrink-0" />
          <span>
            Our certified executive will visit your address, verify the phone&apos;s physical condition,
            and transfer payment immediately upon completion.
          </span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="mr-2 size-4" /> Back
          </Button>
          <Button
            onClick={onConfirm}
            className="bg-emerald-600 hover:bg-emerald-500 font-bold px-8 rounded-xl shadow-md text-base"
          >
            Confirm Pickup <PackageCheck className="ml-2 size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
