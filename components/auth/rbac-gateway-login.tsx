"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ShieldCheck, Lock, User, KeyRound, ArrowRight, ChevronDown, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"

type RbacGatewayLoginProps = {
  onSuccess?: () => void
}

export function RbacGatewayLogin({ onSuccess }: RbacGatewayLoginProps) {
  const router = useRouter()
  const { login, quickLogin } = useAuth()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [demoAccountsOpen, setDemoAccountsOpen] = useState(false)

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    if (!username.trim() || !password.trim()) {
      setError("Please enter both your User ID and Password.")
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      const res = login(username, password)
      setIsLoading(false)

      if (res.success) {
        if (onSuccess) onSuccess()
        // Determine redirect destination from stored account role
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
    }, 400)
  }

  function handleQuickFill(accUsername: string, accPass: string) {
    setUsername(accUsername)
    setPassword(accPass)
    setError("")
  }

  return (
    <div className="flex min-h-[88vh] items-center justify-center p-4 bg-linear-to-b from-zinc-950 via-zinc-900 to-black text-white">
      <Card className="w-full max-w-md border-zinc-800 bg-zinc-900/90 text-white backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden">
        {/* Header */}
        <CardHeader className="text-center pb-2 pt-8 border-b border-zinc-800/80 bg-zinc-950/40">
          <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-500 to-teal-700 text-white shadow-lg shadow-emerald-950/50">
            <Lock className="size-7" />
          </div>
          <CardTitle className="text-2xl font-black tracking-tight text-white">
            ReCell Enterprise Portal
          </CardTitle>
          <CardDescription className="text-xs text-zinc-400 mt-1 max-w-xs mx-auto leading-relaxed">
            Unified authentication for Operations Management and Certified Franchise Partners.
          </CardDescription>
        </CardHeader>

        <CardContent className="p-6 sm:p-8 space-y-5">
          {error && (
            <div className="rounded-xl border border-red-500/40 bg-red-950/50 p-3 text-xs text-red-200 flex items-center gap-2">
              <span className="font-bold">Access Denied:</span> {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                <User className="size-3.5 text-emerald-400" /> Work ID / Username
              </label>
              <Input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter work ID (e.g. opsadmin, delhivendor)"
                className="bg-zinc-800/80 border-zinc-700 text-white h-11 rounded-xl placeholder:text-zinc-500 focus:border-emerald-500 focus:ring-emerald-500 text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                  <KeyRound className="size-3.5 text-emerald-400" /> Password
                </label>
                <button
                  type="button"
                  onClick={() => alert("Contact ReCell Platform IT Support (helpdesk@recell.in) to reset password.")}
                  className="text-[11px] text-emerald-400 hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="bg-zinc-800/80 border-zinc-700 text-white h-11 rounded-xl placeholder:text-zinc-500 focus:border-emerald-500 focus:ring-emerald-500 text-xs"
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold h-11 rounded-xl shadow-lg shadow-emerald-950 text-sm transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <span>Authenticating role...</span>
              ) : (
                <>
                  <span>Sign In to Workspace</span>
                  <ArrowRight className="size-4" />
                </>
              )}
            </Button>
          </form>

          {/* Clean Demo Accounts Helper (Accordion style) */}
          <div className="border-t border-zinc-800/80 pt-4">
            <button
              type="button"
              onClick={() => setDemoAccountsOpen(!demoAccountsOpen)}
              className="w-full flex items-center justify-between text-xs text-zinc-400 hover:text-white py-1 transition-colors"
            >
              <span className="font-semibold text-[11px]">Demo Role Credentials (Click to pre-fill)</span>
              <ChevronDown className={`size-3.5 transition-transform ${demoAccountsOpen ? "rotate-180" : ""}`} />
            </button>

            {demoAccountsOpen && (
              <div className="mt-3 space-y-2 rounded-2xl bg-zinc-950/60 p-3 text-xs border border-zinc-800">
                <div
                  onClick={() => handleQuickFill("opsadmin", "admin123")}
                  className="cursor-pointer rounded-xl p-2 hover:bg-zinc-800/60 transition-colors flex items-center justify-between"
                >
                  <div>
                    <p className="font-bold text-blue-300">Operations Admin (Central Ops)</p>
                    <p className="text-[10px] text-zinc-400">opsadmin / admin123</p>
                  </div>
                  <span className="text-[10px] text-blue-400 font-bold">Auto-opens Admin →</span>
                </div>

                <div
                  onClick={() => handleQuickFill("nehaadmin", "admin123")}
                  className="cursor-pointer rounded-xl p-2 hover:bg-zinc-800/60 transition-colors flex items-center justify-between"
                >
                  <div>
                    <p className="font-bold text-blue-300">Operations Admin (South/West Lead)</p>
                    <p className="text-[10px] text-zinc-400">nehaadmin / admin123</p>
                  </div>
                  <span className="text-[10px] text-blue-400 font-bold">Auto-opens Admin →</span>
                </div>

                <div
                  onClick={() => handleQuickFill("delhivendor", "vendor123")}
                  className="cursor-pointer rounded-xl p-2 hover:bg-zinc-800/60 transition-colors flex items-center justify-between"
                >
                  <div>
                    <p className="font-bold text-emerald-300">Vendor Partner (Delhi Hub)</p>
                    <p className="text-[10px] text-zinc-400">delhivendor / vendor123</p>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-bold">Auto-opens Vendor →</span>
                </div>

                <div
                  onClick={() => handleQuickFill("bangalorevendor", "vendor123")}
                  className="cursor-pointer rounded-xl p-2 hover:bg-zinc-800/60 transition-colors flex items-center justify-between"
                >
                  <div>
                    <p className="font-bold text-emerald-300">Vendor Partner (Bengaluru TechCity)</p>
                    <p className="text-[10px] text-zinc-400">bangalorevendor / vendor123</p>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-bold">Auto-opens Vendor →</span>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-500 pt-1">
            <ShieldCheck className="size-4 text-emerald-500" />
            Protected by ReCell Enterprise RBAC Gateway
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
