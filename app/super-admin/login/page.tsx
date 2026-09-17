"use client"

import { SuperAdminLogin } from "@/components/auth/super-admin-login"
import { useRouter } from "next/navigation"

export default function SuperAdminLoginPage() {
  const router = useRouter()
  return <SuperAdminLogin onSuccess={() => router.push("/super-admin")} />
}
