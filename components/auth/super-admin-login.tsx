"use client"

import { useState } from "react"
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, ShieldCheck, Sparkles, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { useAuth } from "@/lib/auth-context"

type SuperAdminLoginProps = {
  onSuccess?: () => void
}

export function SuperAdminLogin({ onSuccess }: SuperAdminLoginProps) {
  const { login, quickLogin } = useAuth()
  const [username, setUsername] = useState("superadmin")
  const [password, setPassword] = useState("admin123")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState("")

  function handleLogin(e?: React.FormEvent) {
    if (e) e.preventDefault()
    setError("")
    const res = login(username, password)
    if (res.success) {
      if (onSuccess) onSuccess()
    } else {
      setError(res.message || "Invalid credentials")
    }
  }

  function handleQuickDemo() {
    quickLogin("super-admin")
    if (onSuccess) onSuccess()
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
            Enter your credentials to access your financial dashboard
          </p>
        </div>

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-700 flex items-center gap-2 font-medium">
            <span className="font-extrabold">Error:</span> {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email / Username Field */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">
              EMAIL ADDRESS
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 size-4 text-zinc-400" />
              <Input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="rayan@company.com"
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
                onClick={() => alert("Password reset link sent to registered email")}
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
              id="remember"
              checked={rememberMe}
              onCheckedChange={(val) => setRememberMe(Boolean(val))}
              className="border-zinc-300 data-[state=checked]:bg-[#121926] data-[state=checked]:border-[#121926]"
            />
            <label htmlFor="remember" className="text-xs text-zinc-600 font-medium cursor-pointer">
              Remember me on this device
            </label>
          </div>

          {/* Main Dark Charcoal Submit Button */}
          <Button
            type="submit"
            className="w-full bg-[#121926] hover:bg-[#1E2530] text-white font-extrabold h-11 rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            Sign in to Dashboard <ArrowRight className="size-4" />
          </Button>
        </form>

        {/* Quick 1-Click Demo & Footer */}
        <div className="border-t border-zinc-100 pt-5 space-y-3 text-center">
          <p className="text-[11px] text-zinc-500 font-medium">
            Demo Credentials: <code className="text-[#121926] font-extrabold bg-zinc-100 px-2 py-0.5 rounded">superadmin</code> / <code className="text-[#121926] font-extrabold bg-zinc-100 px-2 py-0.5 rounded">admin123</code>
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={handleQuickDemo}
            className="w-full border-zinc-200 bg-zinc-50 text-[#121926] hover:bg-zinc-100 rounded-xl h-10 text-xs font-extrabold transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="size-3.5 text-[#00B5B5]" />
            1-Click Quick Super Admin Login
          </Button>
        </div>

        {/* Security Encryption Footer Note */}
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-400 font-medium pt-2 text-center">
          <ShieldCheck className="size-3.5 text-zinc-400 shrink-0" />
          <span>Protected by enterprise-grade security protocols & data encryption.</span>
        </div>
      </div>
    </div>
  )
}
