"use client"

import { Globe2, RotateCcw, ShieldCheck, Smartphone, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Lead, PickupSchedule } from "@/lib/types"

type TrackingStepProps = {
  order: Lead
  schedule: PickupSchedule
  onNewOrder: () => void
}

export function TrackingStep({
  order,
  schedule,
  onNewOrder,
}: TrackingStepProps) {
  const milestones = [
    {
      title: "Order Placed & Confirmed",
      time: "Just now",
      completed: true,
      desc: "Pickup request assigned to local doorstep dispatch center",
    },
    {
      title: "Executive Assigned",
      time: order.assignedAgentId ? "Rohit Verma (Agent #402)" : "Executive assigned",
      completed: true,
      desc: "Doorstep officer carrying digital diagnostic kit & cash payout terminal",
    },
    {
      title: "Doorstep Visit & Inspection",
      time: `${schedule.date}, ${schedule.timeSlot}`,
      completed: false,
      desc: "Physical inspection of screen, camera, battery & body condition",
    },
    {
      title: "Certified Data Erasure",
      time: "During doorstep visit",
      completed: false,
      desc: "DoD 5220.22-M military grade wiping executed before your eyes",
    },
    {
      title: "Instant Cash/UPI Payout",
      time: "Immediate transfer",
      completed: false,
      desc: "Amount credited directly to your UPI ID / Bank before agent leaves",
    },
  ]

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] font-sans">
      <Card className="rounded-3xl border border-zinc-200 shadow-md bg-white overflow-hidden">
        <CardHeader className="border-b border-zinc-100 bg-[#F4F8F8] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-extrabold text-[#00B5B5] uppercase tracking-wider flex items-center gap-1">
                <Truck className="size-3.5" /> Cashify Live Order Tracking
              </p>
              <CardTitle className="text-xl font-black text-[#121926] sm:text-2xl mt-0.5">
                Booking ID: {order.orderId}
              </CardTitle>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onNewOrder}
              className="border-zinc-200 text-zinc-700 hover:bg-zinc-100 rounded-xl text-xs font-bold"
            >
              <RotateCcw className="mr-1.5 size-3.5" /> Sell Another Phone
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-4 sm:p-6 space-y-6">
          {/* Stepper tracking milestone items */}
          <div className="relative pl-7 space-y-6 before:absolute before:left-3 before:top-2.5 before:bottom-2.5 before:w-0.5 before:bg-zinc-200">
            {milestones.map((milestone, idx) => (
              <div key={idx} className="relative flex items-start gap-3.5">
                <div
                  className={`absolute -left-7 mt-0.5 flex size-6 items-center justify-center rounded-full border text-xs font-black transition-all ${
                    milestone.completed
                      ? "border-[#00B5B5] bg-[#00B5B5] text-white shadow-xs"
                      : "border-zinc-300 bg-white text-zinc-400"
                  }`}
                >
                  {milestone.completed ? "✓" : idx + 1}
                </div>
                <div>
                  <p className="text-sm font-black text-[#121926]">{milestone.title}</p>
                  <p className="text-xs font-extrabold text-[#00B5B5] mt-0.5">{milestone.time}</p>
                  <p className="text-xs text-zinc-500 font-medium mt-0.5 leading-relaxed">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#00B5B5]/30 bg-[#E6F7F7] p-4 text-xs text-[#121926] font-medium space-y-1">
            <span className="font-extrabold text-[#00B5B5] block flex items-center gap-1.5">
              <ShieldCheck className="size-4" /> Need to modify date, time or address?
            </span>
            <p className="text-zinc-700 leading-relaxed">
              Our executive will call 30 minutes before arriving. To modify your booking slot, call toll-free <strong>1800-258-7186</strong>.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Side Brand Promo Card */}
      <div className="rounded-3xl bg-gradient-to-b from-[#121926] to-[#1E2530] p-6 sm:p-8 text-white text-center flex flex-col justify-between shadow-xl">
        <div className="space-y-4">
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#00B5B5] text-white font-black text-xl shadow-md">
            <Smartphone className="size-6" />
          </span>
          <h3 className="text-2xl font-black leading-snug">
            India&apos;s #1 <br />
            <span className="text-[#00B5B5]">Re-Commerce Platform</span>
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed max-w-xs mx-auto font-medium">
            Sell your old mobile phone safely, get instant cash in hand, and contribute to certified CPCB eco-friendly electronics recycling.
          </p>
        </div>

        <div className="my-8">
          <div className="relative mx-auto size-32 rounded-full border-2 border-[#00B5B5]/40 p-2">
            <div className="size-full rounded-full bg-gradient-to-br from-[#00B5B5] to-[#009E9E] flex items-center justify-center shadow-inner">
              <Globe2 className="size-16 text-white opacity-90" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-zinc-800 pt-5 text-center">
          <div>
            <p className="text-xl font-black text-[#00B5B5]">1M+</p>
            <p className="text-[10px] text-zinc-400 font-bold">Happy Sellers</p>
          </div>
          <div>
            <p className="text-xl font-black text-[#00B5B5]">100%</p>
            <p className="text-[10px] text-zinc-400 font-bold">Safe Wiping</p>
          </div>
          <div>
            <p className="text-xl font-black text-[#00B5B5]">1500+</p>
            <p className="text-[10px] text-zinc-400 font-bold">Pincodes</p>
          </div>
        </div>
      </div>
    </div>
  )
}
