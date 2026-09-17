export type DeviceCategory = {
  id: string
  name: string
  iconName: string
  description: string
  popularBrands: PhoneBrand[]
  conditionQuestions?: ConditionQuestion[]
}

export type PhoneBrand = {
  id: string
  name: string
  mark: string
  tone: string
  logo?: string
  description: string
  categoryId?: string
}

export type PhoneVariant = {
  id: string
  ram?: string
  storage: string
  label: string
  basePrice: number
  popular?: boolean
}

export type PhoneModel = {
  id: string
  brandId: string
  name: string
  year: number
  imageTone: string
  imageUrl: string
  startingPrice: number
  variants: PhoneVariant[]
}

export type ConditionKey = "no-damage" | "minor" | "cracked" | "not-working"

export type ConditionOption = {
  key: ConditionKey
  label: string
  description: string
  multiplier: number
}

export type ConditionQuestion = {
  id: string
  stepNumber: number
  totalSteps: number
  title: string
  description: string
  options: ConditionOption[]
}

export type QuoteInput = {
  variant: PhoneVariant
  conditionScores: Record<string, ConditionKey>
  accessories: {
    charger: boolean
    cable: boolean
    box: boolean
    invoice: boolean
  }
}

export type Quote = {
  amount: number
  range: string
  maxPossiblePrice: number
  confidence: string
}

export type Marketplace = "Cashify" | "Flipkart Refurbished" | "Local demand"

export type MarketListing = {
  marketplace: Marketplace
  price: number
  status: "Live" | "Recent" | "Unavailable"
  checkedAt: string
}

export type MarketComparison = {
  referencePrice: number
  yourOffer: number
  savings: number
  listings: MarketListing[]
}

export type CustomerDetails = {
  name: string
  email: string
  phone: string
}

export type PickupAddress = {
  type: "Home" | "Work"
  fullAddress: string
  pincode: string
  city: string
  landmark?: string
}

export type PickupSchedule = {
  date: string
  timeSlot: string
}

export type OrderTrackingStep = {
  id: string
  title: string
  time?: string
  status: "completed" | "current" | "pending"
  description?: string
}

/* ============================================================
   RBAC & OPERATIONS TYPES
   ============================================================ */

export type RBACRole = "super_admin" | "ops_admin" | "vendor_admin" | "field_agent"

export type UserAccount = {
  id: string
  username: string
  name: string
  email: string
  phone: string
  role: RBACRole
  vendorId?: string
  storeId?: string
  assignedCities: string[]
  assignedPincodes: string[]
  active: boolean
  createdAt: string
}

export type LeadStatus =
  | "New"
  | "Dispatched"
  | "Agent Assigned"
  | "Inspection due"
  | "Final quote sent"
  | "Customer accepted"
  | "Completed"
  | "Cancelled"

export type JobType = "Selling" | "Buying" | "Exchange"

export type PhysicalDefect = {
  id: string
  name: string
  deduction: number
  detected: boolean
  photoUrl?: string
  notes?: string
}

export type Lead = {
  id: string
  orderId: string
  customer: string
  phone: string
  email: string
  device: string
  brandId: string
  variant: string
  initialQuote: number
  finalQuote: number
  deductions: number
  pickupAddress: PickupAddress
  schedule: PickupSchedule
  vendorId: string | null
  storeId: string | null
  assignedAgentId?: string | null
  status: LeadStatus
  receivedAt: string
  jobType: JobType
  accessories: {
    charger: boolean
    cable: boolean
    box: boolean
    invoice: boolean
  }
  inspectionReport?: {
    defects: PhysicalDefect[]
    photos: string[]
    agentNotes?: string
    inspectedAt?: string
  }
}

export type Vendor = {
  id: string
  name: string
  contactPerson: string
  email: string
  phone: string
  city: string
  pincodes: string
  activeJobs: number
  rating: number
  status: "Active" | "Paused"
  storeCount: number
  soldPhones: number
  boughtPhones: number
  exchanges: number
  commissionRate: number
}

export type Store = {
  id: string
  vendorId: string
  name: string
  city: string
  area: string
  pincodes: string
  distance: string
  jobsToday: number
  status: "Open" | "Busy" | "Paused"
}

export type VendorNotification = {
  id: string
  vendorId: string
  title: string
  detail: string
  time: string
  type: "New pickup" | "Exchange" | "Priority" | "Dispute"
  unread: boolean
}

export type PricingRule = {
  id: string
  label: string
  type: "margin" | "deduction" | "bonus"
  value: string
  description: string
  enabled: boolean
}

export type FieldAgent = {
  id: string
  name: string
  phone: string
  vendorId: string
  storeId: string
  activePickups: number
  completedToday: number
  status: "On-Duty" | "Busy" | "Off-Duty"
  vehicleNumber: string
  rating: number
}

export type SettlementTransaction = {
  id: string
  orderId: string
  customer: string
  vendorName: string
  amount: number
  commission: number
  payoutMode: "UPI" | "IMPS" | "Bank Transfer"
  status: "Settled" | "Processing" | "Pending Approval"
  date: string
}

export type DisputeTicket = {
  id: string
  orderId: string
  customer: string
  agentName: string
  initialQuote: number
  revisedQuote: number
  disputedDeduction: number
  reason: string
  status: "Open Review" | "Resolved (Refund)" | "Rejected"
  createdAt: string
}

export type StoreInventory = {
  id: string
  orderId: string
  device: string
  imei: string
  grade: "A+ (Like New)" | "B (Minor Wear)" | "C (Dented)" | "D (Needs Care)"
  buyPrice: number
  receivedDate: string
  vaultLocation: string
  status: "In Vault" | "Dispatched for Refurb" | "Listed for Resale"
}
