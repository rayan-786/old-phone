"use client"

import { useState } from "react"
import Link from "next/link"
import {
  MapPin,
  Search,
  ChevronDown,
  User,
  Menu,
  X,
  Smartphone,
  RotateCcw,
  Headphones,
  ShoppingBag,
  Wrench,
  LogOut,
  ShieldCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { CustomerLoginModal } from "@/components/auth/customer-login-modal"
import { useAuth } from "@/lib/auth-context"

const CITIES = [
  "New Delhi (NCR)",
  "Mumbai",
  "Bengaluru",
  "Pune",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Ahmedabad",
]

type CustomerHeaderProps = {
  onSearch?: (term: string) => void
  onSelectTrack?: () => void
}

export function CustomerHeader({ onSearch, onSelectTrack }: CustomerHeaderProps) {
  const { user, role, logout } = useAuth()
  const [selectedCity, setSelectedCity] = useState("New Delhi (NCR)")
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false)
  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSearchQuery(e.target.value)
    if (onSearch) onSearch(e.target.value)
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-md shadow-xs">
        {/* Top utility bar */}
        <div className="border-b border-zinc-100 bg-[#f8faf8] px-4 py-1.5 text-xs text-zinc-600 hidden md:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <div className="flex items-center gap-6">
              {/* City selector dropdown */}
              <div className="relative">
                <button
                  onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                  className="flex items-center gap-1.5 font-medium text-zinc-700 hover:text-emerald-700 transition-colors"
                >
                  <MapPin className="size-3.5 text-emerald-600" />
                  <span>{selectedCity}</span>
                  <ChevronDown className="size-3 text-zinc-400" />
                </button>

                {cityDropdownOpen && (
                  <div className="absolute left-0 top-full mt-1.5 w-48 rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-xl z-50">
                    <p className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                      Popular Cities
                    </p>
                    {CITIES.map((city) => (
                      <button
                        key={city}
                        onClick={() => {
                          setSelectedCity(city)
                          setCityDropdownOpen(false)
                        }}
                        className={`w-full rounded-xl px-2.5 py-1.5 text-left text-xs transition-colors ${
                          selectedCity === city
                            ? "bg-emerald-50 text-emerald-800 font-bold"
                            : "hover:bg-zinc-50 text-zinc-700"
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <span className="flex items-center gap-1.5 text-[11px] text-zinc-500">
                <ShieldCheck className="size-3.5 text-emerald-600" />
                Certified Doorstep Evaluation & Instant Bank/UPI Transfer
              </span>
            </div>

            <div className="flex items-center gap-4 text-[11px] font-medium text-zinc-500">
              <span className="flex items-center gap-1">
                <Headphones className="size-3.5 text-emerald-600" /> Helpline: 1800-RECELL-IN
              </span>
              <button
                onClick={onSelectTrack}
                className="hover:text-emerald-700 transition-colors flex items-center gap-1"
              >
                <RotateCcw className="size-3" /> Track Existing Order
              </button>
            </div>
          </div>
        </div>

        {/* Main Cashify-style navigation bar */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-600 font-black text-white text-base shadow-sm group-hover:bg-emerald-500 transition-colors">
                RC
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-tight text-zinc-900 leading-none">
                  ReCell<span className="text-emerald-600">.</span>
                </span>
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mt-0.5">
                  Smart Buyback
                </span>
              </div>
            </Link>
          </div>

          {/* Search bar in center */}
          <div className="relative hidden md:flex flex-1 max-w-lg mx-4">
            <Search className="absolute left-3.5 top-3 size-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search your phone to sell (e.g. iPhone 15, Redmi Note 14, S24)..."
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-zinc-200 bg-zinc-50/80 text-xs font-medium text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all outline-hidden"
            />
          </div>

          {/* Quick Categories Navigation */}
          <nav className="hidden lg:flex items-center gap-1 text-xs font-semibold text-zinc-700">
            <Link
              href="/"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-emerald-700 bg-emerald-50 font-bold"
            >
              <Smartphone className="size-3.5" /> Sell Phone
            </Link>
            <button
              onClick={() => alert("Browse Refurbished devices catalog")}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-zinc-100 transition-colors"
            >
              <ShoppingBag className="size-3.5 text-zinc-500" /> Buy Refurbished
            </button>
            <button
              onClick={() => alert("Doorstep Repair service booking")}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-zinc-100 transition-colors"
            >
              <Wrench className="size-3.5 text-zinc-500" /> Repair Phone
            </button>
            <button
              onClick={onSelectTrack}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-zinc-100 transition-colors"
            >
              <RotateCcw className="size-3.5 text-zinc-500" /> Track Order
            </button>
          </nav>

          {/* User Profile / Login */}
          <div className="flex items-center gap-2">
            {user && role === "customer" ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-xs">
                  <div className="size-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-[10px]">
                    {user.name.charAt(0)}
                  </div>
                  <span className="font-bold text-emerald-900 hidden sm:inline">{user.name}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="text-xs text-zinc-500 hover:text-red-600 hover:bg-red-50"
                  title="Sign out"
                >
                  <LogOut className="size-3.5" />
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => setLoginModalOpen(true)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 h-9 rounded-xl text-xs shadow-xs"
              >
                <User className="size-3.5 mr-1" /> Sign In
              </Button>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-zinc-600 hover:bg-zinc-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="px-4 pb-3 md:hidden">
          <div className="relative">
            <Search className="absolute left-3.5 top-3 size-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search phone to sell (e.g. iPhone, Redmi)..."
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-zinc-200 bg-zinc-50 text-xs text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:border-emerald-500 outline-hidden"
            />
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-zinc-200 bg-white p-4 space-y-3 lg:hidden">
            <div className="flex items-center justify-between pb-2 border-b">
              <span className="text-xs font-semibold text-zinc-500 flex items-center gap-1">
                <MapPin className="size-3.5 text-emerald-600" /> {selectedCity}
              </span>
              <button
                onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                className="text-xs text-emerald-700 font-bold"
              >
                Change
              </button>
            </div>

            <div className="space-y-1">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-emerald-700 bg-emerald-50"
              >
                <Smartphone className="size-4" /> Sell Old Phone
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  if (onSelectTrack) onSelectTrack()
                }}
                className="flex w-full items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-zinc-700 hover:bg-zinc-50"
              >
                <RotateCcw className="size-4 text-zinc-500" /> Track My Order
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  alert("Browse refurbished catalog")
                }}
                className="flex w-full items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-zinc-700 hover:bg-zinc-50"
              >
                <ShoppingBag className="size-4 text-zinc-500" /> Buy Refurbished
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Customer Mobile/OTP Sign In Modal */}
      <CustomerLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
      />
    </>
  )
}
