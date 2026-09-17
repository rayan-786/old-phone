"use client"

import { useState, useMemo, useEffect } from "react"
import { ShieldCheck, Truck, Zap, Recycle, Smartphone, Check } from "lucide-react"

import { phoneBrands, phoneModels } from "@/lib/catalog"
import { calculateQuote } from "@/lib/pricing"
import { getMarketComparison } from "@/lib/market"
import { mockLeads } from "@/lib/operations"
import { apiClient } from "@/lib/api-client"
import type {
  ConditionKey,
  CustomerDetails,
  Lead,
  MarketComparison,
  PhoneModel,
  PickupAddress,
  PickupSchedule,
  Quote,
} from "@/lib/types"

import { HomeStep } from "./steps/home-step"
import { BrandStep } from "./steps/brand-step"
import { ModelStep } from "./steps/model-step"
import { VariantStep } from "./steps/variant-step"
import { TeaserStep } from "./steps/teaser-step"
import { ConditionScreenStep } from "./steps/condition-screen-step"
import { ConditionBodyStep } from "./steps/condition-body-step"
import { AccessoriesStep } from "./steps/accessories-step"
import { EstimateStep } from "./steps/estimate-step"
import { DetailsStep } from "./steps/details-step"
import { OtpStep } from "./steps/otp-step"
import { AddressStep } from "./steps/address-step"
import { ScheduleStep } from "./steps/schedule-step"
import { ConfirmationStep } from "./steps/confirmation-step"
import { TrackingStep } from "./steps/tracking-step"

type ViewStep =
  | "home"
  | "brand"
  | "model"
  | "variant"
  | "teaser"
  | "screen_cond"
  | "body_cond"
  | "accessories"
  | "quote"
  | "details"
  | "otp"
  | "address"
  | "schedule"
  | "confirmation"
  | "tracking"

export function SellingFlow() {
  const [currentStep, setCurrentStep] = useState<ViewStep>("home")

  // Selections
  const [selectedBrandId, setSelectedBrandId] = useState<string>("apple")
  const [selectedModelId, setSelectedModelId] = useState<string>("iphone-13")
  const [selectedVariantId, setSelectedVariantId] = useState<string>("iphone-13-256")
  const [modelViewMode, setModelViewMode] = useState<"grid" | "list">("grid")
  const [brandSearch, setBrandSearch] = useState("")
  const [modelSearch, setModelSearch] = useState("")

  // Conditions
  const [conditionScores, setConditionScores] = useState<Record<string, ConditionKey>>({
    screen: "no-damage",
    body: "no-damage",
  })
  const [accessories, setAccessories] = useState({
    charger: true,
    cable: true,
    box: false,
    invoice: false,
  })

  // Customer & Pickup details
  const [customer, setCustomer] = useState<CustomerDetails>({
    name: "Amit Sharma",
    phone: "9876543210",
    email: "amit.sharma@example.com",
  })
  const [termsAccepted, setTermsAccepted] = useState(true)
  const [otpDigits, setOtpDigits] = useState(["4", "8", "1", "9", "2", "0"])
  const [otpTimer, setOtpTimer] = useState(28)

  const [address, setAddress] = useState<PickupAddress>({
    type: "Home",
    fullAddress: "Flat 402, Green Glen Heights, Saket",
    pincode: "110017",
    city: "New Delhi",
    landmark: "Near Select Citywalk",
  })

  const [schedule, setSchedule] = useState<PickupSchedule>({
    date: "Tue 6 Mar",
    timeSlot: "9 AM - 12 PM",
  })

  // State for backend API quote calculation & submission
  const [apiQuote, setApiQuote] = useState<Quote | null>(null)
  const [isApiLoading, setIsApiLoading] = useState(false)

  // Computed models & variant
  const selectedBrand = useMemo(
    () => phoneBrands.find((b) => b.id === selectedBrandId) || phoneBrands[0],
    [selectedBrandId]
  )

  const availableModels = useMemo(() => {
    return phoneModels
      .filter((m) => m.brandId === selectedBrandId)
      .filter((m) => m.name.toLowerCase().includes(modelSearch.toLowerCase()))
  }, [selectedBrandId, modelSearch])

  const selectedModel = useMemo(
    () => phoneModels.find((m) => m.id === selectedModelId) || availableModels[0] || phoneModels[0],
    [selectedModelId, availableModels]
  )

  const selectedVariant = useMemo(() => {
    return (
      selectedModel?.variants.find((v) => v.id === selectedVariantId) ||
      selectedModel?.variants[0] ||
      phoneModels[0].variants[0]
    )
  }, [selectedModel, selectedVariantId])

  // Local calculation fallback
  const fallbackQuote = useMemo<Quote>(() => {
    return calculateQuote({
      variant: selectedVariant,
      conditionScores,
      accessories,
    })
  }, [selectedVariant, conditionScores, accessories])

  // Active quote used in the app (Backend API quote or local fallback)
  const calculatedQuote = apiQuote || fallbackQuote

  const marketComparison = useMemo<MarketComparison>(() => {
    return getMarketComparison(selectedVariant, calculatedQuote)
  }, [selectedVariant, calculatedQuote])

  // Fetch backend pricing quote when entering quote step or accessories change
  useEffect(() => {
    let isMounted = true
    async function fetchBackendQuote() {
      setIsApiLoading(true)
      const res = await apiClient.calculateQuote({
        variantId: selectedVariant.id,
        conditionScores,
        accessories,
      })
      if (isMounted && res) {
        setApiQuote(res)
      }
      if (isMounted) setIsApiLoading(false)
    }

    if (currentStep === "quote" || currentStep === "accessories") {
      fetchBackendQuote()
    }
    return () => {
      isMounted = false
    }
  }, [currentStep, selectedVariant.id, conditionScores, accessories])

  // Active order state for tracking
  const [activeOrder, setActiveOrder] = useState<Lead>(mockLeads[0])

  // OTP Countdown timer
  useEffect(() => {
    if (currentStep === "otp" && otpTimer > 0) {
      const interval = setInterval(() => setOtpTimer((prev) => prev - 1), 1000)
      return () => clearInterval(interval)
    }
  }, [currentStep, otpTimer])

  async function handleCreateOrder() {
    setIsApiLoading(true)
    const orderPayload = {
      customer,
      device: selectedModel.name,
      brandId: selectedBrand.id,
      variant: selectedVariant.label,
      initialQuote: calculatedQuote.amount,
      pickupAddress: address,
      schedule,
      accessories,
    }

    const res = await apiClient.submitOrder(orderPayload)
    setIsApiLoading(false)

    if (res && res.success && res.order) {
      setActiveOrder(res.order)
    } else {
      // Fallback lead creation if offline
      const newOrderId = `RC${new Date().getFullYear()}${String(Date.now()).slice(-6)}`
      const fallbackLead: Lead = {
        id: `lead-${Date.now()}`,
        orderId: newOrderId,
        customer: customer.name || "Customer",
        phone: customer.phone,
        email: customer.email,
        device: selectedModel.name,
        brandId: selectedBrand.id,
        variant: selectedVariant.label,
        initialQuote: calculatedQuote.amount,
        finalQuote: calculatedQuote.amount,
        deductions: 0,
        pickupAddress: address,
        schedule,
        vendorId: "vendor-delhi",
        storeId: "store-del-saket",
        status: "Dispatched",
        receivedAt: "Just now",
        jobType: "Selling",
        accessories,
      }
      setActiveOrder(fallbackLead)
    }

    setCurrentStep("confirmation")
  }

  // Calculate visual active step index for Cashify Progress Indicator Bar
  const getStepProgressIndex = () => {
    if (currentStep === "home") return 0
    if (["brand", "model", "variant"].includes(currentStep)) return 1
    if (["teaser", "screen_cond", "body_cond", "accessories"].includes(currentStep)) return 2
    if (["quote", "details", "otp"].includes(currentStep)) return 3
    if (["address", "schedule"].includes(currentStep)) return 4
    return 5
  }

  const stepProgressIndex = getStepProgressIndex()

  return (
    <div className="mx-auto max-w-5xl px-3 py-4 sm:px-6 sm:py-8 font-sans space-y-6">
      {/* Cashify Step Progress Indicator Header */}
      <div className="rounded-3xl border border-zinc-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-xl bg-[#00B5B5] text-white font-black shadow-xs">
              <Smartphone className="size-5" />
            </div>
            <div>
              <h1 className="text-lg font-black text-[#121926] sm:text-xl flex items-center gap-1.5 leading-none">
                oldphone <span className="size-2 rounded-full bg-[#00B5B5] inline-block animate-pulse" />
              </h1>
              <p className="text-[11px] text-zinc-500 font-medium mt-0.5">
                Sell Old Device • Guaranteed Highest Cash Payout
              </p>
            </div>
          </div>

          {/* Breadcrumb Context Pill */}
          {currentStep !== "home" && (
            <div className="flex items-center gap-1.5 text-xs font-extrabold bg-[#E6F7F7] text-[#00B5B5] px-3 py-1.5 rounded-xl border border-[#00B5B5]/20">
              <span>{selectedBrand.name}</span>
              <span>›</span>
              <span>{selectedModel.name}</span>
              {selectedVariant && (
                <>
                  <span>›</span>
                  <span>{selectedVariant.label}</span>
                </>
              )}
            </div>
          )}
        </div>

        {/* Visual Progress Steps Bar */}
        {currentStep !== "home" && currentStep !== "confirmation" && currentStep !== "tracking" && (
          <div className="pt-2">
            <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-extrabold sm:text-xs">
              <div className={`pb-1 border-b-2 transition-all ${stepProgressIndex >= 1 ? "border-[#00B5B5] text-[#00B5B5]" : "border-zinc-200 text-zinc-400"}`}>
                1. Select Device
              </div>
              <div className={`pb-1 border-b-2 transition-all ${stepProgressIndex >= 2 ? "border-[#00B5B5] text-[#00B5B5]" : "border-zinc-200 text-zinc-400"}`}>
                2. Condition Check
              </div>
              <div className={`pb-1 border-b-2 transition-all ${stepProgressIndex >= 3 ? "border-[#00B5B5] text-[#00B5B5]" : "border-zinc-200 text-zinc-400"}`}>
                3. Instant Valuation
              </div>
              <div className={`pb-1 border-b-2 transition-all ${stepProgressIndex >= 4 ? "border-[#00B5B5] text-[#00B5B5]" : "border-zinc-200 text-zinc-400"}`}>
                4. Schedule Pickup
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SCREEN 1: HOME / SELL HERO */}
      {currentStep === "home" && (
        <HomeStep
          brands={phoneBrands}
          onSellClick={() => setCurrentStep("brand")}
          onSelectBrand={(brandId) => {
            setSelectedBrandId(brandId)
            setCurrentStep("model")
          }}
          onTrackClick={() => setCurrentStep("tracking")}
        />
      )}

      {/* SCREEN 2: SELECT BRAND */}
      {currentStep === "brand" && (
        <BrandStep
          brands={phoneBrands}
          selectedBrandId={selectedBrandId}
          search={brandSearch}
          onSearchChange={setBrandSearch}
          onSelectBrand={(brandId) => {
            setSelectedBrandId(brandId)
            setCurrentStep("model")
          }}
          onBack={() => setCurrentStep("home")}
        />
      )}

      {/* SCREEN 3: SELECT MODEL (GRID & FLEX/LIST TOGGLE) */}
      {currentStep === "model" && (
        <ModelStep
          brand={selectedBrand}
          models={availableModels}
          selectedModelId={selectedModelId}
          search={modelSearch}
          viewMode={modelViewMode}
          onSearchChange={setModelSearch}
          onViewModeToggle={setModelViewMode}
          onSelectModel={(model: PhoneModel) => {
            setSelectedModelId(model.id)
            setSelectedVariantId(model.variants[0]?.id || "")
            setCurrentStep("variant")
          }}
          onBack={() => setCurrentStep("brand")}
        />
      )}

      {/* SCREEN 4: SELECT VARIANT */}
      {currentStep === "variant" && (
        <VariantStep
          brand={selectedBrand}
          model={selectedModel}
          selectedVariantId={selectedVariantId}
          onSelectVariant={setSelectedVariantId}
          onContinue={() => setCurrentStep("teaser")}
          onBack={() => setCurrentStep("model")}
        />
      )}

      {/* SCREEN 4b: TEASER "UP TO ₹XX,000 TAK JA SAKTA HAI" */}
      {currentStep === "teaser" && (
        <TeaserStep
          model={selectedModel}
          quote={calculatedQuote}
          onContinue={() => setCurrentStep("screen_cond")}
          onBack={() => setCurrentStep("variant")}
        />
      )}

      {/* SCREEN 5: DEVICE CONDITION (SCREEN) */}
      {currentStep === "screen_cond" && (
        <ConditionScreenStep
          model={selectedModel}
          selectedCondition={conditionScores.screen}
          onSelectCondition={(cond) =>
            setConditionScores((prev) => ({ ...prev, screen: cond }))
          }
          onContinue={() => setCurrentStep("body_cond")}
          onBack={() => setCurrentStep("teaser")}
        />
      )}

      {/* SCREEN 6: BODY CONDITION */}
      {currentStep === "body_cond" && (
        <ConditionBodyStep
          model={selectedModel}
          selectedCondition={conditionScores.body}
          onSelectCondition={(cond) =>
            setConditionScores((prev) => ({ ...prev, body: cond }))
          }
          onContinue={() => setCurrentStep("accessories")}
          onBack={() => setCurrentStep("screen_cond")}
        />
      )}

      {/* SCREEN 7: ACCESSORIES */}
      {currentStep === "accessories" && (
        <AccessoriesStep
          model={selectedModel}
          accessories={accessories}
          onToggleAccessory={(key, val) =>
            setAccessories((prev) => ({ ...prev, [key]: val }))
          }
          onContinue={() => setCurrentStep("quote")}
          onBack={() => setCurrentStep("body_cond")}
        />
      )}

      {/* SCREEN 8: ESTIMATED VALUE (WITH CASHIFY/FLIPKART BENCHMARK) */}
      {currentStep === "quote" && (
        <EstimateStep
          model={selectedModel}
          quote={calculatedQuote}
          marketComparison={marketComparison}
          onContinue={() => setCurrentStep("details")}
          onBack={() => setCurrentStep("accessories")}
        />
      )}

      {/* SCREEN 9: YOUR DETAILS */}
      {currentStep === "details" && (
        <DetailsStep
          customer={customer}
          termsAccepted={termsAccepted}
          onCustomerChange={(updates) => setCustomer((prev) => ({ ...prev, ...updates }))}
          onTermsChange={setTermsAccepted}
          onContinue={() => {
            setOtpTimer(28)
            setCurrentStep("otp")
          }}
          onBack={() => setCurrentStep("quote")}
        />
      )}

      {/* SCREEN 10: VERIFY OTP */}
      {currentStep === "otp" && (
        <OtpStep
          phone={customer.phone}
          otpDigits={otpDigits}
          otpTimer={otpTimer}
          onChangeOtpDigit={(idx, val) =>
            setOtpDigits((prev) => {
              const next = [...prev]
              next[idx] = val
              return next
            })
          }
          onResendOtp={() => setOtpTimer(30)}
          onVerify={() => setCurrentStep("address")}
          onBack={() => setCurrentStep("details")}
        />
      )}

      {/* SCREEN 11: PICKUP ADDRESS */}
      {currentStep === "address" && (
        <AddressStep
          address={address}
          onAddressChange={(updates) => setAddress((prev) => ({ ...prev, ...updates }))}
          onDetectLocation={() =>
            setAddress((prev) => ({
              ...prev,
              pincode: "110017",
              city: "New Delhi",
            }))
          }
          onContinue={() => setCurrentStep("schedule")}
          onBack={() => setCurrentStep("otp")}
        />
      )}

      {/* SCREEN 12: SCHEDULE PICKUP */}
      {currentStep === "schedule" && (
        <ScheduleStep
          schedule={schedule}
          onScheduleChange={(updates) => setSchedule((prev) => ({ ...prev, ...updates }))}
          onConfirm={handleCreateOrder}
          onBack={() => setCurrentStep("address")}
        />
      )}

      {/* SCREEN 13: ORDER CONFIRMATION */}
      {currentStep === "confirmation" && (
        <ConfirmationStep
          order={activeOrder}
          model={selectedModel}
          variant={selectedVariant}
          address={address}
          schedule={schedule}
          onTrackOrder={() => setCurrentStep("tracking")}
          onGoHome={() => setCurrentStep("home")}
        />
      )}

      {/* SCREEN 14: TRACK ORDER */}
      {currentStep === "tracking" && (
        <TrackingStep
          order={activeOrder}
          schedule={schedule}
          onNewOrder={() => setCurrentStep("home")}
        />
      )}
    </div>
  )
}
