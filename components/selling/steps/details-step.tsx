"use client"

import { ArrowLeft, ArrowRight, ShieldCheck, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import type { CustomerDetails } from "@/lib/types"

type DetailsStepProps = {
  customer: CustomerDetails
  termsAccepted: boolean
  onCustomerChange: (details: Partial<CustomerDetails>) => void
  onTermsChange: (accepted: boolean) => void
  onContinue: () => void
  onBack: () => void
}

export function DetailsStep({
  customer,
  termsAccepted,
  onCustomerChange,
  onTermsChange,
  onContinue,
  onBack,
}: DetailsStepProps) {
  const isValid = Boolean(customer.name.trim() && customer.phone.trim().length === 10 && termsAccepted)

  return (
    <Card className="rounded-3xl border-zinc-200 shadow-md bg-white overflow-hidden">
      <CardHeader className="border-b border-zinc-100 bg-[#F4F8F8] p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-extrabold text-[#00B5B5] uppercase tracking-wider flex items-center gap-1">
              <User className="size-3.5" /> Customer Contact Information
            </p>
            <CardTitle className="text-xl font-black text-[#121926] sm:text-2xl mt-0.5">
              Enter Your Personal Details
            </CardTitle>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onBack}
            className="border-zinc-200 text-zinc-700 hover:bg-zinc-100 rounded-xl text-xs font-bold"
          >
            <ArrowLeft className="mr-1.5 size-3.5" /> Quote
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-6 space-y-5">
        <div className="space-y-4">
          <label className="block space-y-1 text-xs font-extrabold text-[#121926]">
            Full Name
            <Input
              placeholder="Enter your full name"
              value={customer.name}
              onChange={(e) => onCustomerChange({ name: e.target.value })}
              className="rounded-xl h-11 border-zinc-200 bg-white text-xs font-semibold focus:border-[#00B5B5] focus:ring-2 focus:ring-[#00B5B5]/20"
            />
          </label>

          <label className="block space-y-1 text-xs font-extrabold text-[#121926]">
            Mobile Number (for pickup SMS & payment OTP)
            <div className="relative">
              <span className="absolute left-3.5 top-3 text-xs font-black text-zinc-500">+91</span>
              <Input
                placeholder="10 digit mobile number"
                value={customer.phone}
                onChange={(e) => onCustomerChange({ phone: e.target.value })}
                className="pl-12 rounded-xl h-11 border-zinc-200 bg-white text-xs font-semibold focus:border-[#00B5B5] focus:ring-2 focus:ring-[#00B5B5]/20"
                maxLength={10}
              />
            </div>
          </label>

          <label className="block space-y-1 text-xs font-extrabold text-[#121926]">
            Email Address (Optional - for digital invoice & receipt)
            <Input
              placeholder="your.name@example.com"
              value={customer.email}
              onChange={(e) => onCustomerChange({ email: e.target.value })}
              className="rounded-xl h-11 border-zinc-200 bg-white text-xs font-semibold focus:border-[#00B5B5] focus:ring-2 focus:ring-[#00B5B5]/20"
            />
          </label>

          <div className="flex items-center gap-2.5 pt-2">
            <Checkbox
              checked={termsAccepted}
              onCheckedChange={(val) => onTermsChange(Boolean(val))}
              id="terms"
              className="border-zinc-300 data-[state=checked]:bg-[#00B5B5] data-[state=checked]:border-[#00B5B5]"
            />
            <label htmlFor="terms" className="text-xs text-zinc-600 font-medium cursor-pointer">
              I agree to Cashify <span className="font-bold text-[#00B5B5]">Terms of Service</span> and{" "}
              <span className="font-bold text-[#00B5B5]">DoD Data Wiping Guarantee</span>
            </label>
          </div>
        </div>

        <div className="rounded-2xl bg-[#E6F7F7] border border-[#00B5B5]/20 p-3.5 text-xs text-[#121926] font-medium flex items-center gap-2">
          <ShieldCheck className="size-4 text-[#00B5B5] shrink-0" />
          <span>Your mobile number is 100% encrypted & never shared with third-party advertisers.</span>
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
            Send SMS OTP <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
