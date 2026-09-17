"use client"

import { ArrowLeft, Check, ShieldCheck, Smartphone } from "lucide-react"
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
    <Card className="rounded-3xl border border-zinc-200 shadow-xl bg-white text-center p-6 sm:p-10">
      <div className="mx-auto max-w-sm space-y-6">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#E6F7F7] text-[#00B5B5] shadow-xs">
          <Smartphone className="size-8" />
        </div>

        <div>
          <h3 className="text-xl font-black text-[#121926]">Verify Mobile OTP</h3>
          <p className="text-xs text-zinc-500 font-medium mt-1">
            Enter 6-digit code sent via SMS to <strong>+91 {phone || "98765 43210"}</strong>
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
              className="size-11 sm:size-12 rounded-2xl text-center text-lg font-black p-0 border-zinc-200 bg-zinc-50 text-[#121926] focus:border-[#00B5B5] focus:bg-white focus:ring-2 focus:ring-[#00B5B5]/20"
              maxLength={1}
            />
          ))}
        </div>

        <p className="text-xs text-zinc-500 font-medium">
          Didn&apos;t receive SMS?{" "}
          {otpTimer > 0 ? (
            <span className="font-extrabold text-[#00B5B5]">
              Resend in 00:{otpTimer < 10 ? `0${otpTimer}` : otpTimer}
            </span>
          ) : (
            <button
              type="button"
              onClick={onResendOtp}
              className="font-extrabold text-[#00B5B5] hover:underline"
            >
              Resend OTP Now
            </button>
          )}
        </p>

        <div className="flex items-center justify-center gap-3 pt-2">
          <Button variant="outline" onClick={onBack} className="border-zinc-200 text-xs font-bold rounded-xl">
            <ArrowLeft className="mr-2 size-4" /> Change Number
          </Button>
          <Button
            onClick={onVerify}
            className="bg-[#00B5B5] hover:bg-[#009E9E] text-white font-extrabold px-8 h-11 rounded-xl text-xs shadow-md shadow-[#00B5B5]/20"
          >
            Verify & Proceed <Check className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
