"use client"

import Link from "next/link"
import { ShieldCheck, Truck, Zap, Recycle, Award } from "lucide-react"
import { CustomerHeader } from "@/components/customer/customer-header"
import { SellingFlow } from "@/components/selling/selling-flow"

export function CustomerPortal() {
  return (
    <div className="min-h-screen bg-[#fcfdfc] text-zinc-900 flex flex-col">
      {/* Cashify-authentic Customer Header with City picker, search, and login */}
      <CustomerHeader />

      {/* Top Value Assurance Strip */}
      <div className="border-b border-emerald-100 bg-[#f0fdf4] py-2 text-xs text-emerald-900">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6">
          <p className="font-semibold text-emerald-800 flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
            Sell Your Old Phone – 100% Free Doorstep Evaluation & Same-Day Payment
          </p>
          <div className="hidden sm:flex items-center gap-5 text-[11px] font-medium text-emerald-700">
            <span className="flex items-center gap-1">
              <ShieldCheck className="size-3.5 text-emerald-600" /> 100% Safe Data Wipe
            </span>
            <span className="flex items-center gap-1">
              <Truck className="size-3.5 text-emerald-600" /> Free Doorstep Pickup
            </span>
            <span className="flex items-center gap-1">
              <Zap className="size-3.5 text-emerald-600" /> Instant Bank/UPI Transfer
            </span>
            <span className="flex items-center gap-1">
              <Recycle className="size-3.5 text-emerald-600" /> Zero E-Waste Landfill
            </span>
          </div>
        </div>
      </div>

      {/* Main Interactive Cashify Trade-In Experience */}
      <div className="flex-1 py-4 sm:py-8">
        <SellingFlow />
      </div>

      {/* Customer Trust Pillars Strip */}
      <section className="border-t border-zinc-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center font-extrabold text-2xl text-zinc-900 tracking-tight sm:text-3xl mb-8">
            Why Over 1 Million Customers Trust <span className="text-emerald-600">ReCell</span>
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-6 text-center space-y-2">
              <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <Zap className="size-6" />
              </div>
              <h3 className="font-bold text-sm text-zinc-900">Highest Valuation</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Automated live AI pricing checks cashify and flipkart buyback offers to ensure you receive the maximum payout.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-6 text-center space-y-2">
              <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <Truck className="size-6" />
              </div>
              <h3 className="font-bold text-sm text-zinc-900">Free Doorstep Pickup</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Choose your preferred date and time. Our certified field executive visits your location free of charge.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-6 text-center space-y-2">
              <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <ShieldCheck className="size-6" />
              </div>
              <h3 className="font-bold text-sm text-zinc-900">Certified Data Wiping</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Every device undergoes military-grade DOD 5220.22-M certified data erasure so your personal photos and data remain 100% secure.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-6 text-center space-y-2">
              <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <Award className="size-6" />
              </div>
              <h3 className="font-bold text-sm text-zinc-900">Instant UPI Payout</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Money is credited to your Google Pay, PhonePe, Paytm, or direct bank account before our executive leaves your doorstep.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pure Consumer Footer (No internal admin or vendor links) */}
      <footer className="border-t border-zinc-200 bg-zinc-900 text-zinc-400 py-12 text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="flex size-7 items-center justify-center rounded-lg bg-emerald-500 text-black font-black text-xs">
                  RC
                </div>
                <span className="font-bold text-white text-base">ReCell Technologies</span>
              </div>
              <p className="text-zinc-400 leading-relaxed text-xs">
                India&apos;s leading circular smartphone marketplace. Helping millions turn old electronics into cash safely while protecting the environment from electronic landfill waste.
              </p>
              <p className="text-[11px] text-zinc-500">
                CPCB Authorized & ISO 27001 Certified Secure Device Processing Partner.
              </p>
            </div>

            <div>
              <p className="font-bold text-white text-sm mb-3">Popular Brands to Sell</p>
              <ul className="space-y-2 font-medium">
                <li><Link href="/" className="hover:text-emerald-400 transition-colors">Sell Apple iPhone</Link></li>
                <li><Link href="/" className="hover:text-emerald-400 transition-colors">Sell Samsung Galaxy</Link></li>
                <li><Link href="/" className="hover:text-emerald-400 transition-colors">Sell Xiaomi Redmi / Poco</Link></li>
                <li><Link href="/" className="hover:text-emerald-400 transition-colors">Sell OnePlus</Link></li>
                <li><Link href="/" className="hover:text-emerald-400 transition-colors">Sell Vivo & Oppo</Link></li>
              </ul>
            </div>

            <div>
              <p className="font-bold text-white text-sm mb-3">Our Services</p>
              <ul className="space-y-2 font-medium">
                <li><Link href="/" className="hover:text-emerald-400 transition-colors">Sell Used Mobile Phone</Link></li>
                <li><Link href="/" className="hover:text-emerald-400 transition-colors">Doorstep Phone Inspection</Link></li>
                <li><Link href="/" className="hover:text-emerald-400 transition-colors">Refurbished Smartphones</Link></li>
                <li><Link href="/" className="hover:text-emerald-400 transition-colors">Corporate Buyback & Exchange</Link></li>
                <li><Link href="/" className="hover:text-emerald-400 transition-colors">Track Existing Order</Link></li>
              </ul>
            </div>

            <div>
              <p className="font-bold text-white text-sm mb-3">Customer Support & Grievance</p>
              <p className="text-zinc-300 font-semibold mb-1">Toll Free: 1800-RECELL-IN (9 AM - 9 PM)</p>
              <p className="text-zinc-400 mb-2">Email: support@recell.in</p>
              <p className="text-zinc-500 leading-relaxed text-[11px]">
                Head Office: 4th Floor, Tech Hub Tower, Outer Ring Road, Bellandur, Bengaluru, Karnataka - 560103
              </p>
            </div>
          </div>

          <div className="border-t border-zinc-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-zinc-500">
            <p>© 2026 ReCell Technologies Pvt. Ltd. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link href="/" className="hover:text-zinc-300">Privacy Policy</Link>
              <Link href="/" className="hover:text-zinc-300">Terms of Service</Link>
              <Link href="/" className="hover:text-zinc-300">Data Wipe Certification</Link>
              <Link href="/" className="hover:text-zinc-300">E-Waste Compliance</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
