"use client"

import { useState } from "react"
import {
  Camera,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Upload,
  Zap,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import type { Lead, PhysicalDefect } from "@/lib/types"

type InspectionTabProps = {
  leads: Lead[]
  selectedLead: Lead
  onSelectLead: (leadId: string) => void
  defects: PhysicalDefect[]
  onToggleDefect: (defectId: string) => void
  uploadedPhotos: string[]
  onAddPhoto: () => void
  isCapturingPhoto: boolean
  agentNotes: string
  onAgentNotesChange: (notes: string) => void
  totalDeduction: number
  finalCalculatedOffer: number
  onSubmitQuote: () => void
  submittedQuote: boolean
}

export function InspectionTab({
  leads,
  selectedLead,
  onSelectLead,
  defects,
  onToggleDefect,
  uploadedPhotos,
  onAddPhoto,
  isCapturingPhoto,
  agentNotes,
  onAgentNotesChange,
  totalDeduction,
  finalCalculatedOffer,
  onSubmitQuote,
  submittedQuote,
}: InspectionTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 mb-1">
            On-Site Diagnostic Station
          </Badge>
          <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
            Doorstep Physical Verification & Defect Deductions
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Tick physical defects recognized at customer home. Price deducts automatically with photo proof.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.8fr]">
        {/* Job Selector */}
        <Card className="rounded-3xl border-zinc-200 shadow-xs h-fit">
          <CardHeader className="border-b pb-4">
            <CardTitle className="text-base font-bold">Assigned Pickups</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y text-xs">
              {leads.map((lead) => {
                const isSelected = selectedLead.id === lead.id
                return (
                  <button
                    key={lead.id}
                    type="button"
                    onClick={() => onSelectLead(lead.id)}
                    className={`flex w-full items-center justify-between p-4 text-left transition-all hover:bg-zinc-50 ${
                      isSelected ? "bg-emerald-50/60 border-l-4 border-emerald-600" : ""
                    }`}
                  >
                    <div>
                      <span className="font-bold text-zinc-900 block">{lead.customer}</span>
                      <span className="text-zinc-500">{lead.device}</span>
                      <span className="block text-[10px] text-zinc-400">
                        {lead.pickupAddress.pincode}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-zinc-900 block">
                        ₹{lead.finalQuote.toLocaleString("en-IN")}
                      </span>
                      <Badge className="bg-zinc-100 text-zinc-800 text-[9px]">
                        {lead.status}
                      </Badge>
                    </div>
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Physical Check & Photo Evidence Station */}
        <Card className="rounded-3xl border-zinc-200 shadow-xs">
          <CardHeader className="border-b pb-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <CardTitle className="text-lg font-bold">Physical Verification</CardTitle>
                  <Badge className="bg-zinc-100 text-zinc-800 font-mono font-bold text-xs">
                    {selectedLead.orderId}
                  </Badge>
                </div>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Customer: <strong>{selectedLead.customer}</strong> · {selectedLead.pickupAddress.fullAddress}
                </p>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-zinc-400 block uppercase font-bold">
                  Scheduled Initial Price
                </span>
                <span className="text-xl font-black text-zinc-800">
                  ₹{selectedLead.initialQuote.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-6 space-y-6">
            {/* Defect Checklist */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="text-sm font-bold text-zinc-900 flex items-center gap-1.5">
                    <ClipboardCheck className="size-4 text-emerald-600" /> Physical Defect Checklist
                  </h4>
                  <p className="text-xs text-zinc-500">
                    Tick defects recognized by field agent. Price will deduct automatically in real time.
                  </p>
                </div>
                {totalDeduction > 0 && (
                  <Badge className="bg-rose-100 text-rose-800 border-rose-300 font-bold">
                    -₹{totalDeduction.toLocaleString("en-IN")} Total Deduction
                  </Badge>
                )}
              </div>

              <div className="space-y-2.5">
                {defects.map((defect) => (
                  <label
                    key={defect.id}
                    className={`flex cursor-pointer items-center justify-between rounded-2xl border p-3.5 transition-all ${
                      defect.detected
                        ? "border-rose-300 bg-rose-50/40 ring-1 ring-rose-300"
                        : "border-zinc-200 bg-white hover:bg-zinc-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={defect.detected}
                        onCheckedChange={() => onToggleDefect(defect.id)}
                      />
                      <div>
                        <p className="text-xs font-bold text-zinc-900">{defect.name}</p>
                        {defect.notes && (
                          <p className="text-[11px] text-rose-600 italic mt-0.5">
                            Note: {defect.notes}
                          </p>
                        )}
                      </div>
                    </div>
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                        defect.detected
                          ? "bg-rose-600 text-white font-mono"
                          : "bg-zinc-100 text-zinc-500"
                      }`}
                    >
                      -₹{defect.deduction.toLocaleString("en-IN")}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Photo Evidence Upload Proof */}
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-700 flex items-center gap-1.5">
                    <Camera className="size-4 text-emerald-700" /> Defect Photo Evidence (Required)
                  </h4>
                  <p className="text-[11px] text-zinc-500">
                    Photos uploaded here are shared with Customer & Central Ops to validate deductions.
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={onAddPhoto}
                  disabled={isCapturingPhoto}
                  className="h-8 text-xs rounded-xl border-emerald-600 text-emerald-800 hover:bg-emerald-50"
                >
                  <Upload className="mr-1.5 size-3.5" />
                  {isCapturingPhoto ? "Capturing..." : "+ Add Photo Evidence"}
                </Button>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                {uploadedPhotos.map((url, idx) => (
                  <div
                    key={idx}
                    className="group relative size-24 overflow-hidden rounded-2xl border-2 border-emerald-500 bg-white shadow-xs"
                  >
                    <img
                      src={url}
                      alt="Defect proof"
                      className="size-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>Evidence #{idx + 1}</span>
                      <span className="text-[9px] text-emerald-300">Verified</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inspector Notes */}
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Field Agent Inspection Notes
              </label>
              <Input
                value={agentNotes}
                onChange={(e) => onAgentNotesChange(e.target.value)}
                placeholder="Remarks on physical check..."
                className="rounded-xl h-10 text-xs"
              />
            </div>

            {/* Real-time Recalculated Final Price Bar */}
            <div className="rounded-2xl bg-linear-to-r from-[#09261b] to-[#041a12] p-5 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-emerald-300">
                  <span>Scheduled: ₹{selectedLead.initialQuote.toLocaleString("en-IN")}</span>
                  {totalDeduction > 0 && (
                    <span className="text-rose-400 font-semibold">
                      (-₹{totalDeduction.toLocaleString("en-IN")} defect deduction)
                    </span>
                  )}
                </div>
                <p className="text-3xl font-black text-white mt-1">
                  Final Revised Offer: ₹{finalCalculatedOffer.toLocaleString("en-IN")}
                </p>
                <p className="text-[11px] text-emerald-400 mt-0.5">
                  ✓ Reflects in real time on customer & admin screens
                </p>
              </div>

              <Button
                onClick={onSubmitQuote}
                disabled={submittedQuote}
                className="bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold px-6 rounded-xl shadow-md h-11 shrink-0 text-sm"
              >
                {submittedQuote ? (
                  <>
                    <Check className="mr-2 size-4" /> Final Quote Dispatched
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 size-4" /> Submit Revised Offer
                  </>
                )}
              </Button>
            </div>

            {submittedQuote && (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 text-xs text-emerald-900 font-medium flex items-start gap-2.5">
                <CheckCircle2 className="size-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Digital Slip Sent to Customer:</span> Offer revised to{" "}
                  <strong>₹{finalCalculatedOffer.toLocaleString("en-IN")}</strong> with photo proof.
                  Once customer agrees on doorstep, instant UPI payment is triggered.
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
