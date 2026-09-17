"use client"

import { ArrowLeft, ArrowRight } from "lucide-react"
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
    <Card className="rounded-3xl border-zinc-200 shadow-sm">
      <CardHeader className="border-b pb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">
              Sell &gt; Your Details
            </p>
            <CardTitle className="text-xl font-bold sm:text-2xl mt-0.5">Your Details</CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="mr-1 size-4" /> Quote
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-4 sm:p-6 space-y-4">
        <div className="space-y-3">
          <label className="block space-y-1 text-xs font-bold text-zinc-700">
            Full Name
            <Input
              placeholder="Enter your full name"
              value={customer.name}
              onChange={(e) => onCustomerChange({ name: e.target.value })}
              className="rounded-xl h-11"
            />
          </label>

          <label className="block space-y-1 text-xs font-bold text-zinc-700">
            Mobile Number (for pickup SMS & OTP)
            <div className="relative">
              <span className="absolute left-3 top-3 text-xs font-bold text-zinc-400">+91</span>
              <Input
                placeholder="10 digit mobile number"
                value={customer.phone}
                onChange={(e) => onCustomerChange({ phone: e.target.value })}
                className="pl-12 rounded-xl h-11"
                maxLength={10}
              />
            </div>
          </label>

          <label className="block space-y-1 text-xs font-bold text-zinc-700">
            Email Address (Optional - for payment invoice)
            <Input
              placeholder="enter.your.email@example.com"
              value={customer.email}
              onChange={(e) => onCustomerChange({ email: e.target.value })}
              className="rounded-xl h-11"
            />
          </label>

          <div className="flex items-center gap-2 pt-2">
            <Checkbox
              checked={termsAccepted}
              onCheckedChange={(val) => onTermsChange(Boolean(val))}
              id="terms"
            />
            <label htmlFor="terms" className="text-xs text-zinc-600 cursor-pointer">
              I agree to the <span className="font-semibold text-emerald-600">Terms & Conditions</span> and{" "}
              <span className="font-semibold text-emerald-600">Privacy Policy</span>
            </label>
          </div>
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
            Send OTP <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
