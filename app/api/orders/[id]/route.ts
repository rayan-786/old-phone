import { NextResponse } from "next/server"
import { mockLeads } from "@/lib/operations"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const order = mockLeads.find(
    (l) => l.orderId.toLowerCase() === id.toLowerCase() || l.id === id
  )

  if (!order) {
    return NextResponse.json(
      { success: false, error: "Order reference not found" },
      { status: 404 }
    )
  }

  return NextResponse.json({
    success: true,
    data: order,
  })
}
