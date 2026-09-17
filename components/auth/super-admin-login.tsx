"use client"

import { useState } from "react"
import { ShieldCheck, Lock, User, ArrowRight, Sparkles, KeyRound } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"

type SuperAdminLoginProps = {
  onSuccess?: () => void
}

export function SuperAdminLogin({ onSuccess }: SuperAdminLoginProps) {
  const { login, quickLogin } = useAuth()
  const [username, setUsername] = useState("superadmin")
  const [password, setPassword] = useState("admin123")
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
    <div className="flex min-h-[85vh] items-center justify-center p-4 bg-radial from-emerald-950/20 via-zinc-950 to-black text-white">
      <Card className="w-full max-w-md border-emerald-500/30 bg-zinc-900/90 text-white backdrop-blur-xl shadow-2xl shadow-emerald-950/50 rounded-3xl">
        <CardHeader className="text-center pb-2 pt-8">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 shadow-lg shadow-emerald-500/20">
            <Lock className="size-8" />
          </div>
          <div className="flex items-center justify-center gap-2">
            <Badge className="bg-emerald-500/10 text-emerald-300 border-emerald-500/30 px-3 py-0.5 text-xs">
              Executive Root Console
            </Badge>
          </div>
          <CardTitle className="text-2xl font-black tracking-tight mt-3 text-white">
            Super Admin Sign In
          </CardTitle>
          <CardDescription className="text-xs text-zinc-400 mt-1">
            Sign in to manage platform RBAC, scraper pricing engine, and franchise settlements.
          </CardDescription>
        </CardHeader>

        <CardContent className="p-6 sm:p-8 pt-4 space-y-6">
          {error && (
            <div className="rounded-xl border border-red-500/40 bg-red-950/50 p-3 text-xs text-red-200 flex items-center gap-2">
              <span className="font-bold">Error:</span> {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                <User className="size-3.5 text-emerald-400" /> User ID / Username
              </label>
              <Input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="superadmin"
                className="bg-zinc-800/80 border-zinc-700 text-white h-11 rounded-xl focus:border-emerald-500 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                <KeyRound className="size-3.5 text-emerald-400" /> Master Password
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="bg-zinc-800/80 border-zinc-700 text-white h-11 rounded-xl focus:border-emerald-500 focus:ring-emerald-500"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold h-11 rounded-xl shadow-lg shadow-emerald-500/20 text-sm transition-all"
            >
              Sign In to Super Admin <ArrowRight className="size-4 ml-1" />
            </Button>
          </form>

          {/* 1-Click Quick Demo Login */}
          <div className="relative border-t border-zinc-800 pt-5">
            <p className="text-[11px] text-center text-zinc-400 mb-3 font-medium">
              Demo Credentials: <code className="text-emerald-400">superadmin</code> / <code className="text-emerald-400">admin123</code>
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={handleQuickDemo}
              className="w-full border-emerald-500/40 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-900/50 hover:text-white rounded-xl h-10 text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="size-3.5 text-emerald-400" />
              1-Click Quick Super Admin Login
            </Button>
          </div>

          <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-500">
            <ShieldCheck className="size-4 text-emerald-500" />
            256-Bit Encrypted Enterprise RBAC Session
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
