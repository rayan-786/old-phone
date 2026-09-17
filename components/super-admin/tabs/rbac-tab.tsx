"use client"

import { useState } from "react"
import { Check, Eye, EyeOff, Key, Search, UserPlus } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import type { RBACRole, UserAccount, Vendor } from "@/lib/types"

type RbacTabProps = {
  users: UserAccount[]
  vendors: Vendor[]
  onUserCreated: (newUser: UserAccount) => void
}

export function RbacTab({ users, vendors, onUserCreated }: RbacTabProps) {
  const [userSearch, setUserSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState<string>("all")
  const [copiedId, setCopiedId] = useState<string | null>(null)

  // Drawer / Form state
  const [isCreatingUser, setIsCreatingUser] = useState(false)
  const [newName, setNewName] = useState("")
  const [newUsername, setNewUsername] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [newEmail, setNewEmail] = useState("")
  const [newPhone, setNewPhone] = useState("")
  const [newRole, setNewRole] = useState<RBACRole>("vendor_admin")
  const [newVendorId, setNewVendorId] = useState<string>(vendors[0]?.id || "")
  const [newCities, setNewCities] = useState("Delhi NCR")
  const [newPincodes, setNewPincodes] = useState("110001, 110017")
  const [showPassword, setShowPassword] = useState(false)

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.username.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase())
    const matchesRole = roleFilter === "all" || u.role === roleFilter
    return matchesSearch && matchesRole
  })

  function handleCreateUser(e: React.FormEvent) {
    e.preventDefault()
    if (!newUsername || !newName || !newPassword) return

    const created: UserAccount = {
      id: `usr-${Date.now()}`,
      username: newUsername.trim(),
      name: newName.trim(),
      email: newEmail.trim() || `${newUsername}@recell.in`,
      phone: newPhone.trim() || "+91 98000 00000",
      role: newRole,
      vendorId: newRole.includes("vendor") || newRole === "field_agent" ? newVendorId : undefined,
      assignedCities: newCities.split(",").map((c) => c.trim()),
      assignedPincodes: newPincodes.split(",").map((p) => p.trim()),
      active: true,
      createdAt: new Date().toISOString().split("T")[0],
    }

    onUserCreated(created)
    setIsCreatingUser(false)
    setNewName("")
    setNewUsername("")
    setNewPassword("")
    setNewEmail("")
    setNewPhone("")
  }

  function handleCopyCredentials(username: string) {
    navigator.clipboard?.writeText(`User ID: ${username} | Temporary Password: Pass@${username}2026`)
    setCopiedId(username)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge className="bg-purple-100 text-purple-800 border-purple-300 mb-1">
            Access Control
          </Badge>
          <h1 className="text-2xl font-black text-zinc-900 tracking-tight sm:text-3xl">
            Role-Based Access Control (RBAC) & User Management
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Create Admin & Vendor accounts, issue login credentials, and map geofenced pincodes.
          </p>
        </div>
        <Button
          onClick={() => setIsCreatingUser(!isCreatingUser)}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-xs"
        >
          <UserPlus className="mr-1.5 size-4" /> {isCreatingUser ? "Close Form" : "+ Create New User"}
        </Button>
      </div>

      {/* Create User Form Drawer */}
      {isCreatingUser && (
        <Card className="rounded-3xl border-2 border-emerald-500 bg-emerald-50/20 shadow-md">
          <CardHeader className="border-b pb-4">
            <CardTitle className="text-lg font-bold">
              Generate New System User & Issue Password
            </CardTitle>
            <p className="text-xs text-zinc-500">
              Assign exact permissions, map to Vendor Partner Franchise, and restrict to specific pincodes.
            </p>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleCreateUser} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block space-y-1 text-xs font-bold text-zinc-700">
                  Full Name *
                  <Input
                    placeholder="e.g. Rahul Sharma"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    required
                    className="rounded-xl h-10"
                  />
                </label>

                <label className="block space-y-1 text-xs font-bold text-zinc-700">
                  Assigned User ID / Login Username *
                  <Input
                    placeholder="e.g. rahul_vendor1"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    required
                    className="rounded-xl h-10"
                  />
                </label>

                <label className="block space-y-1 text-xs font-bold text-zinc-700">
                  Temporary Password *
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Set initial password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      className="rounded-xl h-10 pr-9"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-zinc-400 hover:text-zinc-600"
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block space-y-1 text-xs font-bold text-zinc-700">
                  RBAC Role Assignment *
                  <select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as RBACRole)}
                    className="h-10 w-full rounded-xl border border-input bg-white px-3 text-xs font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="vendor_admin">Vendor Admin (Franchise Head)</option>
                    <option value="ops_admin">Operations Admin (Lead Dispatcher)</option>
                    <option value="field_agent">Field Agent (Physical Inspector)</option>
                    <option value="super_admin">Super Admin (Root System)</option>
                  </select>
                </label>

                <label className="block space-y-1 text-xs font-bold text-zinc-700">
                  Map to Franchise Partner
                  <select
                    value={newVendorId}
                    onChange={(e) => setNewVendorId(e.target.value)}
                    disabled={newRole === "super_admin" || newRole === "ops_admin"}
                    className="h-10 w-full rounded-xl border border-input bg-white px-3 text-xs font-semibold outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
                  >
                    {vendors.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name} ({v.city})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1 text-xs font-bold text-zinc-700">
                  Assigned Cities
                  <Input
                    placeholder="Delhi NCR, Mumbai"
                    value={newCities}
                    onChange={(e) => setNewCities(e.target.value)}
                    className="rounded-xl h-10"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-1 text-xs font-bold text-zinc-700">
                  Pincodes Covered (comma-separated)
                  <Input
                    placeholder="110001, 110017, 110020"
                    value={newPincodes}
                    onChange={(e) => setNewPincodes(e.target.value)}
                    className="rounded-xl h-10"
                  />
                </label>

                <label className="block space-y-1 text-xs font-bold text-zinc-700">
                  Contact Phone
                  <Input
                    placeholder="+91 98765 43210"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="rounded-xl h-10"
                  />
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t">
                <Button type="button" variant="outline" onClick={() => setIsCreatingUser(false)}>
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl"
                >
                  Generate User & Save RBAC
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Users Directory Table */}
      <Card className="rounded-3xl border-zinc-200 shadow-xs overflow-hidden">
        <CardHeader className="border-b pb-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base font-bold">Registered RBAC Users Directory</CardTitle>
              <p className="text-xs text-zinc-500">
                View all active user IDs, assigned roles, and geofenced territories.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 size-3.5 text-zinc-400" />
                <Input
                  placeholder="Search user..."
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="pl-8 h-8 text-xs rounded-xl w-44"
                />
              </div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="h-8 rounded-xl border border-input bg-white px-2.5 text-xs font-semibold"
              >
                <option value="all">All Roles</option>
                <option value="super_admin">Super Admin</option>
                <option value="ops_admin">Ops Admin</option>
                <option value="vendor_admin">Vendor Admin</option>
                <option value="field_agent">Field Agent</option>
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b bg-zinc-50 font-bold text-zinc-600">
                <tr>
                  <th className="p-3.5 pl-6">User & Identity</th>
                  <th className="p-3.5">Assigned Role</th>
                  <th className="p-3.5">Vendor / Franchise</th>
                  <th className="p-3.5">Pincodes Covered</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 pr-6 text-right">Credentials</th>
                </tr>
              </thead>
              <tbody className="divide-y text-zinc-700">
                {filteredUsers.map((user) => {
                  const vendor = vendors.find((v) => v.id === user.vendorId)
                  return (
                    <tr key={user.id} className="hover:bg-zinc-50/80 transition-colors">
                      <td className="p-3.5 pl-6">
                        <div className="flex items-center gap-3">
                          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-zinc-100 font-bold text-zinc-800 text-xs">
                            {user.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-zinc-900">{user.name}</p>
                            <p className="text-[11px] text-zinc-400 font-mono">
                              @{user.username} · {user.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5">
                        <Badge
                          className={
                            user.role === "super_admin"
                              ? "bg-purple-100 text-purple-800 border-purple-300"
                              : user.role === "ops_admin"
                              ? "bg-blue-100 text-blue-800 border-blue-300"
                              : user.role === "vendor_admin"
                              ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                              : "bg-amber-100 text-amber-800 border-amber-300"
                          }
                        >
                          {user.role.replace("_", " ").toUpperCase()}
                        </Badge>
                      </td>
                      <td className="p-3.5">
                        {vendor ? (
                          <div>
                            <span className="font-semibold text-zinc-800">{vendor.name}</span>
                            <span className="block text-[10px] text-zinc-400">{vendor.city}</span>
                          </div>
                        ) : (
                          <span className="text-zinc-400">HQ Central</span>
                        )}
                      </td>
                      <td className="p-3.5">
                        <span className="font-mono text-[11px] text-zinc-600">
                          {user.assignedPincodes.slice(0, 3).join(", ")}
                          {user.assignedPincodes.length > 3 && ` +${user.assignedPincodes.length - 3}`}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                          <span className="size-1.5 rounded-full bg-emerald-600" /> Active
                        </span>
                      </td>
                      <td className="p-3.5 pr-6 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCopyCredentials(user.username)}
                          className="h-7 text-[11px] rounded-lg"
                        >
                          {copiedId === user.username ? (
                            <>
                              <Check className="mr-1 size-3 text-emerald-600" /> Copied
                            </>
                          ) : (
                            <>
                              <Key className="mr-1 size-3 text-zinc-400" /> Copy Login
                            </>
                          )}
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
