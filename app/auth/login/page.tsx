"use client"

import { RbacGatewayLogin } from "@/components/auth/rbac-gateway-login"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function RbacLoginPage() {
  const { role, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated) {
      if (role === "admin") {
        router.push("/admin")
      } else if (role === "vendor") {
        router.push("/vendor")
      } else if (role === "super-admin") {
        router.push("/super-admin")
      }
    }
  }, [isAuthenticated, role, router])

  return (
    <RbacGatewayLogin
      onSuccess={() => {
        // Redirection will trigger via useEffect or direct navigation
      }}
    />
  )
}
