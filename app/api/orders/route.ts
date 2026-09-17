import { NextResponse } from "next/server"
import { mockLeads } from "@/lib/operations"
import type { Lead } from "@/lib/types"

// In-memory store for newly created orders in dev environment
const activeLeadsStore: Lead[] = [...mockLeads]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const phone = searchParams.get("phone")
  const status = searchParams.get("status")

  let leads = activeLeadsStore

  if (phone) {
    leads = leads.filter((l) => l.phone.includes(phone))
  }

  if (status) {
    leads = leads.filter((l) => l.status.toLowerCase() === status.toLowerCase())
  }

  return NextResponse.json({
    success: true,
    count: leads.length,
    data: leads,
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { customer, device, brandId, variant, initialQuote, pickupAddress, schedule, accessories } = body

    if (!customer || !device || !pickupAddress || !schedule) {
      return NextResponse.json(
        { success: false, error: "Missing required booking details" },
        { status: 400 }
      )
    }

    const orderId = `RC${new Date().getFullYear()}${String(Date.now()).slice(-6)}`
    
    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      orderId,
      customer: customer.name || "Customer",
      phone: customer.phone,
      email: customer.email || "",
      device,
      brandId: brandId || "apple",
      variant: variant || "128GB",
      initialQuote: Number(initialQuote) || 15000,
      finalQuote: Number(initialQuote) || 15000,
      deductions: 0,
      pickupAddress,
      schedule,
      vendorId: "vendor-delhi",
      storeId: "store-del-saket",
      status: "Dispatched",
      receivedAt: "Just now",
      jobType: "Selling",
      accessories: accessories || { charger: true, cable: true, box: false, invoice: false },
    }

    // Insert at front of array
    activeLeadsStore.unshift(newLead)

    return NextResponse.json({
      success: true,
      message: "Doorstep pickup booking confirmed",
      orderId,
      order: newLead,
    })
  } catch (error) {
    console.error("Order API Error:", error)
    return NextResponse.json(
      { success: false, error: "Failed to create order" },
      { status: 500 }
    )
  }
}
