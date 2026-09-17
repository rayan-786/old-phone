"use client"

import Link from "next/link"
import { ShieldCheck, Truck, Zap, Recycle, Award, Smartphone } from "lucide-react"
import { CustomerHeader } from "@/components/customer/customer-header"
import { SellingFlow } from "@/components/selling/selling-flow"

export function CustomerPortal() {
  return (
    <div className="min-h-screen bg-[#F8FAFA] text-zinc-900 flex flex-col font-sans">
      {/* Cashify Customer Header with Location selector, search, and login */}
      <CustomerHeader />

      {/* Top Cashify Value Assurance Strip */}
      <div className="border-b border-[#00B5B5]/20 bg-[#E6F7F7] py-2 text-xs text-[#121926]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6">
          <p className="font-bold text-[#121926] flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#00B5B5] animate-pulse" />
            Sell Your Old Phone for Instant Cash – 100% Free Doorstep Evaluation & Immediate Payout
          </p>
          <div className="hidden lg:flex items-center gap-6 text-[11px] font-bold text-[#00B5B5]">
            <span className="flex items-center gap-1 text-zinc-800">
              <ShieldCheck className="size-3.5 text-[#00B5B5]" /> DoD 5220.22-M Data Wipe
            </span>
            <span className="flex items-center gap-1 text-zinc-800">
              <Truck className="size-3.5 text-[#00B5B5]" /> Free Home Pickup
            </span>
            <span className="flex items-center gap-1 text-zinc-800">
              <Zap className="size-3.5 text-[#00B5B5]" /> Same-Day Instant Payment
            </span>
            <span className="flex items-center gap-1 text-zinc-800">
              <Recycle className="size-3.5 text-[#00B5B5]" /> CPCB Authorized Recycling
            </span>
          </div>
        </div>
      </div>

      {/* Main Interactive Cashify Trade-In Experience */}
      <div className="flex-1 py-4 sm:py-8">
        <SellingFlow />
      </div>

      {/* Cashify Trust Pillars Strip */}
      <section className="border-t border-zinc-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-black text-2xl text-[#121926] tracking-tight sm:text-3xl">
              Why Over 1 Million Sellers Trust <span className="text-[#00B5B5]">oldphone</span>
            </h2>
            <p className="text-xs text-zinc-500 font-medium mt-1">
              India&apos;s most reliable circular marketplace for instant phone buyback & doorstep pickup
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="group rounded-3xl border border-zinc-200/80 bg-zinc-50/50 p-6 text-center space-y-3 transition-all hover:border-[#00B5B5] hover:bg-white hover:shadow-lg hover:-translate-y-1">
              <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#E6F7F7] text-[#00B5B5] transition-transform group-hover:scale-110">
                <Zap className="size-7" />
              </div>
              <h3 className="font-extrabold text-sm text-[#121926]">Maximum Price Guarantee</h3>
              <p className="text-xs text-zinc-500 leading-relaxed font-medium">
                AI valuation engine benchmarks Cashify & Flipkart market rates to guarantee top payout.
              </p>
            </div>

            <div className="group rounded-3xl border border-zinc-200/80 bg-zinc-50/50 p-6 text-center space-y-3 transition-all hover:border-[#00B5B5] hover:bg-white hover:shadow-lg hover:-translate-y-1">
              <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#E6F7F7] text-[#00B5B5] transition-transform group-hover:scale-110">
                <Truck className="size-7" />
              </div>
              <h3 className="font-extrabold text-sm text-[#121926]">Free Doorstep Pickup</h3>
              <p className="text-xs text-zinc-500 leading-relaxed font-medium">
                Choose your preferred date and time slot. Our certified agent tests device right at your home.
              </p>
            </div>

            <div className="group rounded-3xl border border-zinc-200/80 bg-zinc-50/50 p-6 text-center space-y-3 transition-all hover:border-[#00B5B5] hover:bg-white hover:shadow-lg hover:-translate-y-1">
              <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#E6F7F7] text-[#00B5B5] transition-transform group-hover:scale-110">
                <ShieldCheck className="size-7" />
              </div>
              <h3 className="font-extrabold text-sm text-[#121926]">100% Certified Data Erasure</h3>
              <p className="text-xs text-zinc-500 leading-relaxed font-medium">
                Military-grade DoD 5220.22-M wipe ensures no personal photo, contact, or file can ever be recovered.
              </p>
            </div>

            <div className="group rounded-3xl border border-zinc-200/80 bg-zinc-50/50 p-6 text-center space-y-3 transition-all hover:border-[#00B5B5] hover:bg-white hover:shadow-lg hover:-translate-y-1">
              <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#E6F7F7] text-[#00B5B5] transition-transform group-hover:scale-110">
                <Award className="size-7" />
              </div>
              <h3 className="font-extrabold text-sm text-[#121926]">Instant Bank & UPI Payout</h3>
              <p className="text-xs text-zinc-500 leading-relaxed font-medium">
                Get payment transferred directly to your UPI ID or bank account before the executive leaves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cashify Consumer Footer */}
      <footer className="border-t border-zinc-800 bg-[#121926] text-zinc-400 py-12 text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-xl bg-[#00B5B5] text-white font-black text-sm">
                  <Smartphone className="size-4" />
                </div>
                <span className="font-black text-white text-lg tracking-tight">oldphone</span>
              </div>
              <p className="text-zinc-400 leading-relaxed text-xs">
                India&apos;s premier circular electronics re-commerce platform. Enabling hassle-free doorstep mobile phone buyback.
              </p>
              <p className="text-[11px] text-[#00B5B5] font-bold">
                CPCB Authorized & ISO 27001 Certified Safe Partner.
              </p>
            </div>

            <div>
              <p className="font-bold text-white text-sm mb-3">Popular Devices to Sell</p>
              <ul className="space-y-2 font-medium">
                <li><Link href="/" className="hover:text-[#00B5B5] transition-colors">Sell Apple iPhone</Link></li>
                <li><Link href="/" className="hover:text-[#00B5B5] transition-colors">Sell Samsung Galaxy S & Z Series</Link></li>
                <li><Link href="/" className="hover:text-[#00B5B5] transition-colors">Sell Xiaomi, Redmi & Poco</Link></li>
                <li><Link href="/" className="hover:text-[#00B5B5] transition-colors">Sell OnePlus Smart-phones</Link></li>
                <li><Link href="/" className="hover:text-[#00B5B5] transition-colors">Sell Laptops & MacBooks</Link></li>
              </ul>
            </div>

            <div>
              <p className="font-bold text-white text-sm mb-3">Services</p>
              <ul className="space-y-2 font-medium">
                <li><Link href="/" className="hover:text-[#00B5B5] transition-colors">Sell Used Mobile Phone</Link></li>
                <li><Link href="/" className="hover:text-[#00B5B5] transition-colors">Doorstep Phone Evaluation</Link></li>
                <li><Link href="/" className="hover:text-[#00B5B5] transition-colors">Buy Refurbished Mobiles</Link></li>
                <li><Link href="/" className="hover:text-[#00B5B5] transition-colors">Corporate Buyback & Exchange</Link></li>
                <li><Link href="/" className="hover:text-[#00B5B5] transition-colors">Track Existing Booking</Link></li>
              </ul>
            </div>

            <div>
              <p className="font-bold text-white text-sm mb-3">Customer Care & Support</p>
              <p className="text-white font-bold mb-1">Toll Free: 1800-258-7186 (9 AM - 9 PM)</p>
              <p className="text-zinc-400 mb-2">Email: support@oldphone.in</p>
              <p className="text-zinc-500 leading-relaxed text-[11px]">
                Headquarters: Outer Ring Road, Bellandur, Bengaluru, Karnataka - 560103
              </p>
            </div>
          </div>

          <div className="border-t border-zinc-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-zinc-500">
            <p>© 2026 OldPhone Technologies Pvt. Ltd. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link href="/" className="hover:text-zinc-300">Privacy Policy</Link>
              <Link href="/" className="hover:text-zinc-300">Terms of Service</Link>
              <Link href="/" className="hover:text-zinc-300">Data Wipe Guarantee</Link>
              <Link href="/" className="hover:text-zinc-300">E-Waste Policy</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
