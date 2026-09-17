"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

export type UserRole = "super-admin" | "admin" | "vendor" | "customer"

export interface AuthUser {
  id: string
  username: string
  name: string
  role: UserRole
  email: string
  phone?: string
  vendorId?: string
  storeId?: string
  franchiseName?: string
}

export const MOCK_ACCOUNTS: Record<
  string,
  { user: AuthUser; passwordHash: string }
> = {
  superadmin: {
    passwordHash: "admin123",
    user: {
      id: "usr-super-1",
      username: "superadmin",
      name: "Rajesh Singhania",
      role: "super-admin",
      email: "superadmin@recell.com",
    },
  },
  opsadmin: {
    passwordHash: "admin123",
    user: {
      id: "usr-admin-1",
      username: "opsadmin",
      name: "Vikram Malhotra",
      role: "admin",
      email: "admin@recell.com",
    },
  },
  nehaadmin: {
    passwordHash: "admin123",
    user: {
      id: "usr-admin-2",
      username: "nehaadmin",
      name: "Neha Deshmukh",
      role: "admin",
      email: "neha.ops@recell.com",
    },
  },
  delhivendor: {
    passwordHash: "vendor123",
    user: {
      id: "usr-ven-1",
      username: "delhivendor",
      name: "Sunil Goel",
      role: "vendor",
      email: "vendor@delhi-telecom.com",
      vendorId: "vendor-delhi",
      storeId: "store-del-saket",
      franchiseName: "Delhi Telecom Hub",
    },
  },
  mumbaivendor: {
    passwordHash: "vendor123",
    user: {
      id: "usr-ven-2",
      username: "mumbaivendor",
      name: "Imran Qureshi",
      role: "vendor",
      email: "vendor@mumbai-wireless.com",
      vendorId: "vendor-mumbai",
      storeId: "store-mum-bandra",
      franchiseName: "Bandra Mobile Hub",
    },
  },
  bangalorevendor: {
    passwordHash: "vendor123",
    user: {
      id: "usr-ven-3",
      username: "bangalorevendor",
      name: "Karthik Reddy",
      role: "vendor",
      email: "karthik@bengaluru-gadgets.com",
      vendorId: "vendor-bangalore",
      storeId: "store-blr-indiranagar",
      franchiseName: "Bengaluru TechCity Buyback",
    },
  },
  punevendor: {
    passwordHash: "vendor123",
    user: {
      id: "usr-ven-4",
      username: "punevendor",
      name: "Amol Deshmukh",
      role: "vendor",
      email: "amol@rebootworks.in",
      vendorId: "vendor-pune",
      storeId: "store-pune-kharadi",
      franchiseName: "Reboot Works Pune",
    },
  },
  customer: {
    passwordHash: "123456",
    user: {
      id: "usr-cust-1",
      username: "customer",
      name: "Amit Sharma",
      role: "customer",
      email: "amit.sharma@example.com",
      phone: "9876543210",
    },
  },
}

interface AuthContextType {
  user: AuthUser | null
  role: UserRole | null
  isAuthenticated: boolean
  login: (username: string, password: string) => { success: boolean; message?: string }
  quickLogin: (role: UserRole) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const AUTH_STORAGE_KEY = "recell_auth_session"

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored) as AuthUser
        setUser(parsed)
      }
    } catch {
      // ignore storage errors
    } finally {
      setIsInitialized(true)
    }
  }, [])

  function saveUser(u: AuthUser | null) {
    setUser(u)
    try {
      if (u) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(u))
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY)
      }
    } catch {
      // ignore storage errors
    }
  }

  function login(username: string, password: string): { success: boolean; message?: string } {
    const account = MOCK_ACCOUNTS[username.trim().toLowerCase()]
    if (!account) {
      return { success: false, message: "User ID not found in system." }
    }
    if (account.passwordHash !== password.trim()) {
      return { success: false, message: "Invalid password. Try 'admin123' or 'vendor123'." }
    }
    saveUser(account.user)
    return { success: true }
  }

  function quickLogin(targetRole: UserRole) {
    if (targetRole === "super-admin") {
      saveUser(MOCK_ACCOUNTS.superadmin.user)
    } else if (targetRole === "admin") {
      saveUser(MOCK_ACCOUNTS.opsadmin.user)
    } else if (targetRole === "vendor") {
      saveUser(MOCK_ACCOUNTS.delhivendor.user)
    } else if (targetRole === "customer") {
      saveUser(MOCK_ACCOUNTS.customer.user)
    }
  }

  function logout() {
    saveUser(null)
  }

  // Prevent flicker during initial load
  if (!isInitialized) {
    return null
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role ?? null,
        isAuthenticated: Boolean(user),
        login,
        quickLogin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
