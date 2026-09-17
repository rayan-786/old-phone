import type { Quote, QuoteInput } from "@/lib/types"
import { conditionQuestions } from "@/lib/catalog"

export function calculateQuote({ variant, conditionScores, accessories }: QuoteInput): Quote {
  const multipliers = conditionQuestions.map((question) => {
    const answer = question.options.find(
      (option) => option.key === conditionScores[question.id]
    )
    return answer?.multiplier ?? 0.85
  })

  const averageMultiplier =
    multipliers.reduce((total, multiplier) => total + multiplier, 0) /
    (multipliers.length || 1)

  // Accessories bonus / penalty
  let accessoryBonus = 0
  if (accessories.charger) accessoryBonus += 300
  if (accessories.cable) accessoryBonus += 200
  if (accessories.box) accessoryBonus += 400
  if (accessories.invoice) accessoryBonus += 500

  // Base calculation
  const rawAmount = Math.round((variant.basePrice * averageMultiplier + accessoryBonus) / 100) * 100
  const amount = Math.max(rawAmount, 1000)

  const lowerBound = Math.max(amount - 1500, 500)
  const upperBound = amount + 1200
  const maxPossiblePrice = Math.round((variant.basePrice * 1.05) / 100) * 100

  return {
    amount,
    maxPossiblePrice,
    range: `₹${lowerBound.toLocaleString("en-IN")} - ₹${upperBound.toLocaleString("en-IN")}`,
    confidence: averageMultiplier >= 0.9 ? "High confidence (98%)" : "Estimated quote",
  }
}
