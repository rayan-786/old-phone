"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, ShieldCheck, TrendingUp, ChevronDown, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { useAuth } from "@/lib/auth-context"

type RbacGatewayLoginProps = {
  onSuccess?: () => void
}

export function RbacGatewayLogin({ onSuccess }: RbacGatewayLoginProps) {
  const router = useRouter()
  const { login } = useAuth()
  const [username, setUsername] = useState("opsadmin")
  const [password, setPassword] = useState("admin123")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [demoAccountsOpen, setDemoAccountsOpen] = useState(true)

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    if (!username.trim() || !password.trim()) {
      setError("Please enter both your Work ID and Password.")
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      const res = login(username, password)
      setIsLoading(false)

      if (res.success) {
        if (onSuccess) onSuccess()
        const lower = username.trim().toLowerCase()
        if (lower.includes("ops") || lower.includes("admin") || lower === "nehaadmin") {
          router.push("/admin")
        } else if (lower.includes("vendor")) {
          router.push("/vendor")
        } else {
          router.push("/admin")
        }
      } else {
        setError(res.message || "Invalid credentials. Please verify and try again.")
      }
    }, 300)
  }

  function handleQuickFill(accUsername: string, accPass: string) {
    setUsername(accUsername)
    setPassword(accPass)
    setError("")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFA] p-4 text-[#121926] font-sans">
      <div className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-6 sm:p-10 shadow-2xl space-y-6">
        {/* Top Header Strip (Expense Tracker Style) */}
        <div className="flex items-center justify-between pb-2">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-xl bg-[#121926] text-white shadow-xs">
              <TrendingUp className="size-5 text-[#00B5B5]" />
            </div>
            <span className="font-black text-lg tracking-tight text-[#121926]">
              Old Phone
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-full bg-[#E6F7F7] px-3 py-1 text-[11px] font-extrabold text-[#00B5B5] border border-[#00B5B5]/20">
            <span className="size-2 rounded-full bg-[#00B5B5] animate-pulse" />
            Secure SSL
          </div>
        </div>

        {/* Welcome Back Headings */}
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#121926]">
            Welcome back
          </h2>
          <p className="text-xs text-zinc-500 font-medium">
            Enter your credentials to access your operations & vendor workspace
          </p>
        </div>

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-700 flex items-center gap-2 font-medium">
            <span className="font-extrabold">Access Denied:</span> {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Work ID / Username Field */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">
              WORK ID / USERNAME
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-3.5 size-4 text-zinc-400" />
              <Input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="opsadmin or delhivendor"
                className="pl-10 h-11 rounded-xl border-zinc-200 bg-zinc-50/50 text-xs font-semibold text-[#121926] focus:bg-white focus:border-[#121926] focus:ring-2 focus:ring-[#121926]/10 outline-none"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">
                PASSWORD
              </label>
              <button
                type="button"
                onClick={() => alert("Contact Platform IT Support (helpdesk@oldphone.in) to reset password.")}
                className="text-xs font-bold text-zinc-500 hover:text-[#121926] transition-colors"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 size-4 text-zinc-400" />
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="pl-10 pr-10 h-11 rounded-xl border-zinc-200 bg-zinc-50/50 text-xs font-semibold text-[#121926] focus:bg-white focus:border-[#121926] focus:ring-2 focus:ring-[#121926]/10 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-zinc-400 hover:text-zinc-700 transition-colors"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          {/* Remember me Checkbox */}
          <div className="flex items-center gap-2 pt-1">
            <Checkbox
              id="remember-rbac"
              checked={rememberMe}
              onCheckedChange={(val) => setRememberMe(Boolean(val))}
              className="border-zinc-300 data-[state=checked]:bg-[#121926] data-[state=checked]:border-[#121926]"
            />
            <label htmlFor="remember-rbac" className="text-xs text-zinc-600 font-medium cursor-pointer">
              Remember me on this device
            </label>
          </div>

          {/* Main Dark Charcoal Submit Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#121926] hover:bg-[#1E2530] disabled:opacity-50 text-white font-extrabold h-11 rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <span>Authenticating credentials...</span>
            ) : (
              <>
                <span>Sign in to Workspace</span>
                <ArrowRight className="size-4" />
              </>
            )}
          </Button>
        </form>

        {/* Demo Credentials Drawer */}
        <div className="border-t border-zinc-100 pt-4">
          <button
            type="button"
            onClick={() => setDemoAccountsOpen(!demoAccountsOpen)}
            className="w-full flex items-center justify-between text-xs text-zinc-500 hover:text-zinc-900 py-1 transition-colors cursor-pointer"
          >
            <span className="font-extrabold text-[11px] text-zinc-700">Quick Credentials (Click to pre-fill)</span>
            <ChevronDown className={`size-3.5 transition-transform ${demoAccountsOpen ? "rotate-180" : ""}`} />
          </button>

          {demoAccountsOpen && (
            <div className="mt-3 space-y-2 rounded-2xl bg-zinc-50 p-3 text-xs border border-zinc-200">
              <div
                onClick={() => handleQuickFill("opsadmin", "admin123")}
                className="cursor-pointer rounded-xl p-2.5 bg-white border border-zinc-200 hover:border-[#121926] transition-all flex items-center justify-between shadow-2xs"
              >
                <div>
                  <p className="font-extrabold text-[#121926]">Operations Admin (Central Ops)</p>
                  <p className="text-[10px] text-zinc-500 font-mono">opsadmin / admin123</p>
                </div>
                <span className="text-[10px] text-[#00B5B5] font-extrabold bg-[#E6F7F7] px-2 py-1 rounded-md">Ops Admin →</span>
              </div>

              <div
                onClick={() => handleQuickFill("delhivendor", "vendor123")}
                className="cursor-pointer rounded-xl p-2.5 bg-white border border-zinc-200 hover:border-[#121926] transition-all flex items-center justify-between shadow-2xs"
              >
                <div>
                  <p className="font-extrabold text-[#121926]">Vendor Partner (Delhi Hub)</p>
                  <p className="text-[10px] text-zinc-500 font-mono">delhivendor / vendor123</p>
                </div>
                <span className="text-[10px] text-[#00B5B5] font-extrabold bg-[#E6F7F7] px-2 py-1 rounded-md">Vendor Hub →</span>
              </div>

              <div
                onClick={() => handleQuickFill("bangalorevendor", "vendor123")}
                className="cursor-pointer rounded-xl p-2.5 bg-white border border-zinc-200 hover:border-[#121926] transition-all flex items-center justify-between shadow-2xs"
              >
                <div>
                  <p className="font-extrabold text-[#121926]">Vendor Partner (Bengaluru)</p>
                  <p className="text-[10px] text-zinc-500 font-mono">bangalorevendor / vendor123</p>
                </div>
                <span className="text-[10px] text-[#00B5B5] font-extrabold bg-[#E6F7F7] px-2 py-1 rounded-md">Vendor Hub →</span>
              </div>
            </div>
          )}
        </div>

        {/* Security Encryption Footer Note */}
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-400 font-medium pt-1 text-center">
          <ShieldCheck className="size-3.5 text-zinc-400 shrink-0" />
          <span>Protected by enterprise-grade security protocols & data encryption.</span>
        </div>
      </div>
    </div>
  )
}
