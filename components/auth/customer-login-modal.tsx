"use client"

import { useState } from "react"
import { Smartphone, Check, Sparkles, X, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"

type CustomerLoginModalProps = {
  isOpen: boolean
  onClose: () => void
}

export function CustomerLoginModal({ isOpen, onClose }: CustomerLoginModalProps) {
  const { quickLogin } = useAuth()
  const [phone, setPhone] = useState("9876543210")
  const [otp, setOtp] = useState("123456")
  const [step, setStep] = useState<"phone" | "otp">("phone")
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!isOpen) return null

  function handleSendOtp(e: React.FormEvent) {
    e.preventDefault()
    if (phone.length >= 10) {
      setIsSubmitting(true)
      setTimeout(() => {
        setIsSubmitting(false)
        setStep("otp")
      }, 350)
    }
  }

  function handleVerify(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      quickLogin("customer")
      onClose()
    }, 350)
  }

  function handleQuickDemo() {
    quickLogin("customer")
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <Card className="relative w-full max-w-sm rounded-3xl border-zinc-200 bg-white shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 transition-all"
        >
          <X className="size-4" />
        </button>

        <CardHeader className="text-center pb-2 pt-6">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 mb-2">
            <Smartphone className="size-6" />
          </div>
          <CardTitle className="text-xl font-black text-zinc-900">
            {step === "phone" ? "Sign in to OldPhone" : "Verify Mobile OTP"}
          </CardTitle>
          <CardDescription className="text-xs text-zinc-500 font-medium leading-relaxed">
            {step === "phone"
              ? "Access your saved pickups, live quotes, and wallet payouts."
              : `Enter the 6-digit OTP sent to +91 ${phone}`}
          </CardDescription>
        </CardHeader>

        <CardContent className="p-6 pt-2 space-y-4">
          {step === "phone" ? (
            <form onSubmit={handleSendOtp} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1">
                  Mobile Number
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-xs font-bold text-zinc-400">+91</span>
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10 digit number"
                    className="pl-12 h-11 rounded-xl text-xs font-semibold focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    maxLength={10}
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-11 rounded-xl text-xs shadow-xs"
              >
                {isSubmitting ? "Sending Verification Code..." : "Send Verification Code"}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1">
                  Enter 6-Digit OTP
                </label>
                <Input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  className="text-center font-mono text-lg tracking-widest h-11 rounded-xl focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  maxLength={6}
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-11 rounded-xl text-xs shadow-xs flex items-center justify-center gap-1.5"
              >
                {isSubmitting ? "Verifying..." : <><span>Verify & Continue</span> <Check className="size-4" /></>}
              </Button>
            </form>
          )}

          <div className="border-t border-zinc-100 pt-3">
            <Button
              type="button"
              variant="outline"
              onClick={handleQuickDemo}
              className="w-full border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 rounded-xl h-10 text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="size-3.5 text-emerald-600" />
              1-Click Demo Customer Login
            </Button>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-400">
            <ShieldCheck className="size-3.5 text-emerald-600" />
            100% Secure OTP Authentication
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
