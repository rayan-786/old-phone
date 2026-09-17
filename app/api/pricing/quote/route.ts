import { NextResponse } from "next/server"
import { calculateQuote } from "@/lib/pricing"
import { phoneModels } from "@/lib/catalog"
import type { ConditionKey } from "@/lib/types"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { variantId, conditionScores, accessories } = body as {
      variantId?: string
      conditionScores?: Record<string, ConditionKey>
      accessories?: {
        charger: boolean
        cable: boolean
        box: boolean
        invoice: boolean
      }
    }

    if (!variantId) {
      return NextResponse.json(
        { success: false, error: "variantId is required" },
        { status: 400 }
      )
    }

    // Find the model & variant
    let matchedVariant = null
    for (const model of phoneModels) {
      const v = model.variants.find((v) => v.id === variantId)
      if (v) {
        matchedVariant = v
        break
      }
    }

    if (!matchedVariant) {
      // Fallback to default variant if not found
      matchedVariant = phoneModels[0].variants[0]
    }

    const defaultScores: Record<string, ConditionKey> = {
      screen: "no-damage",
      body: "no-damage",
      ...conditionScores,
    }

    const defaultAccessories = {
      charger: true,
      cable: true,
      box: false,
      invoice: false,
      ...accessories,
    }

    // Calculate quote using pricing engine
    const quote = calculateQuote({
      variant: matchedVariant,
      conditionScores: defaultScores,
      accessories: defaultAccessories,
    })

    return NextResponse.json({
      success: true,
      variantId,
      quote,
      calculatedAt: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Pricing API Error:", error)
    return NextResponse.json(
      { success: false, error: "Internal server error calculating price" },
      { status: 500 }
    )
  }
}
