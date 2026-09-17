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
  Check,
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
        {/* Top Cashify Utility Strip */}
        <div className="border-b border-zinc-100 bg-[#F4F8F8] px-4 py-1.5 text-xs text-zinc-600 hidden md:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <div className="flex items-center gap-6">
              {/* City selector dropdown */}
              <div className="relative">
                <button
                  onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                  className="group flex items-center gap-1.5 font-bold text-zinc-900 hover:text-[#00B5B5] transition-all cursor-pointer"
                >
                  <MapPin className="size-3.5 text-[#00B5B5] group-hover:scale-110 group-hover:rotate-6 transition-transform" />
                  <span>{selectedCity}</span>
                  <ChevronDown className="size-3 text-zinc-400 group-hover:text-[#00B5B5] transition-colors" />
                </button>

                {cityDropdownOpen && (
                  <div className="absolute left-0 top-full mt-1.5 w-52 rounded-2xl border border-zinc-200 bg-white p-2 shadow-2xl z-50 animate-in fade-in zoom-in-95">
                    <p className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
                      Select Your Location
                    </p>
                    {CITIES.map((city) => (
                      <button
                        key={city}
                        onClick={() => {
                          setSelectedCity(city)
                          setCityDropdownOpen(false)
                        }}
                        className={`w-full rounded-xl px-2.5 py-2 text-left text-xs font-semibold flex items-center justify-between transition-colors ${
                          selectedCity === city
                            ? "bg-[#E6F7F7] text-[#00B5B5] font-bold"
                            : "hover:bg-zinc-50 text-zinc-700"
                        }`}
                      >
                        <span>{city}</span>
                        {selectedCity === city && <Check className="size-3.5 text-[#00B5B5]" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <span className="flex items-center gap-1.5 text-[11px] text-zinc-600 font-medium">
                <ShieldCheck className="size-3.5 text-[#00B5B5]" />
                CPCB Authorized • Free Doorstep Inspection • Instant Bank & UPI Payout
              </span>
            </div>

            <div className="flex items-center gap-5 text-[11px] font-semibold text-zinc-500">
              <span className="flex items-center gap-1 text-zinc-700">
                <Headphones className="size-3.5 text-[#00B5B5]" /> Helpline: 1800-258-7186
              </span>
              <button
                onClick={onSelectTrack}
                className="group hover:text-[#00B5B5] transition-colors flex items-center gap-1 text-[#121926] font-bold cursor-pointer"
              >
                <RotateCcw className="size-3 text-[#00B5B5] group-hover:-rotate-45 transition-transform" /> Track Existing Order
              </button>
            </div>
          </div>
        </div>

        {/* Main Cashify Header Navigation Bar */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="flex size-10 items-center justify-center rounded-2xl bg-[#00B5B5] text-white shadow-md shadow-[#00B5B5]/20 group-hover:bg-[#009E9E] transition-all group-hover:scale-105 group-hover:rotate-3">
                <Smartphone className="size-5 transition-transform group-hover:scale-110" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="font-black text-2xl tracking-tight text-[#121926]">
                    oldphone
                  </span>
                  <span className="size-2 rounded-full bg-[#00B5B5] animate-pulse" />
                </div>
                <span className="text-[9px] font-extrabold text-[#00B5B5] uppercase tracking-widest leading-none">
                  Sell Phone • Get Instant Cash
                </span>
              </div>
            </Link>
          </div>

          {/* Search bar in center */}
          <div className="relative hidden md:flex flex-1 max-w-lg mx-4 group">
            <Search className="absolute left-3.5 top-3 size-4 text-zinc-400 group-focus-within:text-[#00B5B5] transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search model to sell e.g. iPhone 15, Redmi Note 13, Galaxy S24..."
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-zinc-200 bg-zinc-50/80 text-xs font-semibold text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:border-[#00B5B5] focus:ring-2 focus:ring-[#00B5B5]/20 transition-all outline-none"
            />
          </div>

          {/* Quick Categories Navigation */}
          <nav className="hidden lg:flex items-center gap-1 text-xs font-bold text-zinc-700">
            <Link
              href="/"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[#00B5B5] bg-[#E6F7F7] font-extrabold shadow-xs transition-all hover:scale-102"
            >
              <Smartphone className="size-4 text-[#00B5B5]" /> Sell Phone
            </Link>
            <button
              onClick={() => alert("Browse Refurbished smartphones & laptops")}
              className="group flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-zinc-700 hover:bg-zinc-100 hover:text-[#00B5B5] transition-all cursor-pointer"
            >
              <ShoppingBag className="size-3.5 text-zinc-400 group-hover:text-[#00B5B5] group-hover:scale-110 transition-all" /> Buy Refurbished
            </button>
            <button
              onClick={() => alert("Doorstep Repair service booking")}
              className="group flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-zinc-700 hover:bg-zinc-100 hover:text-[#00B5B5] transition-all cursor-pointer"
            >
              <Wrench className="size-3.5 text-zinc-400 group-hover:text-[#00B5B5] group-hover:scale-110 transition-all" /> Repair Phone
            </button>
            <button
              onClick={onSelectTrack}
              className="group flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-zinc-700 hover:bg-zinc-100 hover:text-[#00B5B5] transition-all cursor-pointer"
            >
              <RotateCcw className="size-3.5 text-zinc-400 group-hover:text-[#00B5B5] group-hover:-rotate-45 transition-all" /> Track Order
            </button>
          </nav>

          {/* User Profile / Cashify Login Pill */}
          <div className="flex items-center gap-2">
            {user && role === "customer" ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 rounded-xl bg-[#E6F7F7] border border-[#00B5B5]/30 px-3 py-1.5 text-xs">
                  <div className="size-6 rounded-full bg-[#00B5B5] text-white flex items-center justify-center font-bold text-[10px]">
                    {user.name.charAt(0)}
                  </div>
                  <span className="font-bold text-[#121926] hidden sm:inline">{user.name}</span>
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
                className="group bg-[#00B5B5] hover:bg-[#009E9E] text-white font-bold px-5 h-9 rounded-xl text-xs shadow-md shadow-[#00B5B5]/20 transition-all hover:scale-102 cursor-pointer"
              >
                <User className="size-3.5 mr-1.5 group-hover:scale-110 transition-transform" /> Login / Sign Up
              </Button>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-zinc-600 hover:bg-zinc-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="size-5 text-zinc-900" /> : <Menu className="size-5 text-zinc-900" />}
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
              placeholder="Search phone model e.g. iPhone, Redmi..."
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-zinc-200 bg-zinc-50 text-xs text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:border-[#00B5B5] outline-none"
            />
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-zinc-200 bg-white p-4 space-y-3 lg:hidden animate-in slide-in-from-top-2">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
              <span className="text-xs font-bold text-zinc-700 flex items-center gap-1.5">
                <MapPin className="size-3.5 text-[#00B5B5]" /> {selectedCity}
              </span>
              <button
                onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                className="text-xs text-[#00B5B5] font-extrabold"
              >
                Change Location
              </button>
            </div>

            <div className="space-y-1.5">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#00B5B5] bg-[#E6F7F7]"
              >
                <Smartphone className="size-4" /> Sell Used Phone
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  if (onSelectTrack) onSelectTrack()
                }}
                className="flex w-full items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-zinc-700 hover:bg-zinc-50"
              >
                <RotateCcw className="size-4 text-zinc-500" /> Track My Order
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  alert("Browse refurbished catalog")
                }}
                className="flex w-full items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-zinc-700 hover:bg-zinc-50"
              >
                <ShoppingBag className="size-4 text-zinc-500" /> Buy Refurbished Phones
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
