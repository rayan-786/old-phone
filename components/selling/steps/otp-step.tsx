"use client"

import { ArrowLeft, Check, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

type OtpStepProps = {
  phone: string
  otpDigits: string[]
  otpTimer: number
  onChangeOtpDigit: (index: number, val: string) => void
  onResendOtp: () => void
  onVerify: () => void
  onBack: () => void
}

export function OtpStep({
  phone,
  otpDigits,
  otpTimer,
  onChangeOtpDigit,
  onResendOtp,
  onVerify,
  onBack,
}: OtpStepProps) {
  return (
    <Card className="rounded-3xl border-zinc-200 shadow-sm text-center p-6 sm:p-10">
      <div className="mx-auto max-w-sm space-y-6">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
          <Smartphone className="size-7" />
        </div>

        <div>
          <h3 className="text-xl font-bold text-zinc-900">Enter the 6-digit OTP</h3>
          <p className="text-xs text-zinc-500 mt-1">
            We have sent the OTP to <strong>+91 {phone || "98765 43210"}</strong>
          </p>
        </div>

        {/* 6 OTP boxes */}
        <div className="flex justify-center gap-2 sm:gap-3">
          {otpDigits.map((digit, index) => (
            <Input
              key={index}
              value={digit}
              onChange={(e) => {
                const val = e.target.value.slice(-1)
                onChangeOtpDigit(index, val)
              }}
              className="size-11 sm:size-12 rounded-xl text-center text-lg font-bold p-0 border-zinc-300 focus:border-emerald-500 focus:ring-emerald-500"
              maxLength={1}
            />
          ))}
        </div>

        <p className="text-xs text-zinc-500">
          Didn&apos;t receive OTP?{" "}
          {otpTimer > 0 ? (
            <span className="font-semibold text-emerald-600">
              Resend in 00:{otpTimer < 10 ? `0${otpTimer}` : otpTimer}
            </span>
          ) : (
            <button
              type="button"
              onClick={onResendOtp}
              className="font-bold text-emerald-600 hover:underline"
            >
              Resend OTP Now
            </button>
          )}
        </p>

        <div className="flex items-center justify-center gap-3 pt-2">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="mr-2 size-4" /> Back
          </Button>
          <Button
            onClick={onVerify}
            className="bg-emerald-600 hover:bg-emerald-500 font-bold px-8 rounded-xl"
          >
            Verify OTP <Check className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
