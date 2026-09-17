"use client"

import { Globe2, RotateCcw } from "lucide-react"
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
      title: "Order Placed",
      time: "5 Mar 2026, 10:24 AM",
      completed: true,
      desc: "Order successfully received on ReCell network",
    },
    {
      title: "Pickup Scheduled",
      time: `${schedule.date}, ${schedule.timeSlot}`,
      completed: true,
      desc: "Assigned to nearest city hub (Saket)",
    },
    {
      title: "Agent Assigned",
      time: order.assignedAgentId ? "Rohit Verma assigned" : "Pending dispatch",
      completed: Boolean(order.assignedAgentId),
      desc: "Executive will carry digital inspection kit",
    },
    {
      title: "Device Verification",
      time: order.status === "Final quote sent" ? "Inspection completed" : "Pending",
      completed: order.status === "Final quote sent" || order.status === "Completed",
      desc: "Physical check for scratches, dents, and camera",
    },
    {
      title: "Final Offer",
      time:
        order.status === "Final quote sent"
          ? `₹${order.finalQuote.toLocaleString("en-IN")}`
          : "Awaiting physical check",
      completed: order.status === "Final quote sent" || order.status === "Completed",
      desc:
        order.deductions > 0
          ? `Revised with ₹${order.deductions} defect deduction proof`
          : "No deductions applied",
    },
    {
      title: "Instant Payment",
      time: "Pending pickup completion",
      completed: order.status === "Completed",
      desc: "Instant transfer via UPI / IMPS to bank",
    },
  ]

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <Card className="rounded-3xl border-zinc-200 shadow-sm">
        <CardHeader className="border-b pb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">
                Customer Tracking Portal
              </p>
              <CardTitle className="text-xl font-bold sm:text-2xl mt-0.5">
                Order {order.orderId}
              </CardTitle>
            </div>
            <Button variant="ghost" size="sm" onClick={onNewOrder}>
              <RotateCcw className="mr-1 size-4" /> Start New
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 space-y-6">
          {/* Stepper tracking milestone items */}
          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-zinc-200">
            {milestones.map((milestone, idx) => (
              <div key={idx} className="relative flex items-start gap-3">
                <div
                  className={`absolute -left-6 mt-0.5 flex size-5 items-center justify-center rounded-full border text-[10px] font-bold ${
                    milestone.completed
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-zinc-300 bg-white text-zinc-400"
                  }`}
                >
                  {milestone.completed ? "✓" : idx + 1}
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-900">{milestone.title}</p>
                  <p className="text-xs font-semibold text-emerald-600">{milestone.time}</p>
                  <p className="text-[11px] text-zinc-500 mt-0.5">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4 text-xs">
            <span className="font-bold text-emerald-900 block flex items-center gap-1.5">
              <RotateCcw className="size-3.5 text-emerald-700" /> Need to Reschedule or Update Address?
            </span>
            <p className="text-emerald-800/80 mt-1 leading-relaxed">
              Our certified executive will call 30 minutes before arrival. For instant slot modifications, call toll-free <strong>1800-RECELL-IN</strong>.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Side Brand Promo Card from Mockup */}
      <div className="rounded-3xl bg-linear-to-b from-[#063321] to-[#042417] p-6 text-white text-center flex flex-col justify-between shadow-lg">
        <div className="space-y-4">
          <span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 font-black text-xl">
            RC
          </span>
          <h3 className="text-2xl font-black leading-snug">
            A Smarter Way <br />
            To Upgrade
          </h3>
          <p className="text-xs text-emerald-200/80 leading-relaxed max-w-xs mx-auto">
            Sell your old phone today and be part of a cleaner, greener planet. Good phones create a
            brighter tomorrow.
          </p>
        </div>

        <div className="my-8">
          <div className="relative mx-auto size-32 rounded-full border-2 border-emerald-500/40 p-2">
            <div className="size-full rounded-full bg-linear-to-br from-emerald-400 to-teal-700 flex items-center justify-center shadow-inner">
              <Globe2 className="size-16 text-emerald-950 opacity-60" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-emerald-500/20 pt-4 text-center">
          <div>
            <p className="text-lg font-black text-white">1M+</p>
            <p className="text-[10px] text-emerald-300">Happy Users</p>
          </div>
          <div>
            <p className="text-lg font-black text-white">50K+</p>
            <p className="text-[10px] text-emerald-300">Recycled</p>
          </div>
          <div>
            <p className="text-lg font-black text-white">1000+</p>
            <p className="text-[10px] text-emerald-300">Cities</p>
          </div>
        </div>
      </div>
    </div>
  )
}
