import type { ConditionKey, Lead, PhoneBrand, PhoneModel, Quote } from "@/lib/types"

export const apiClient = {
  // Fetch Brands from API
  async getBrands(category = "smartphones"): Promise<PhoneBrand[]> {
    try {
      const res = await fetch(`/api/brands?category=${encodeURIComponent(category)}`)
      if (!res.ok) throw new Error("Failed to fetch brands")
      const json = await res.json()
      return json.data || []
    } catch (err) {
      console.error("API error fetching brands:", err)
      return []
    }
  },

  // Fetch Models for Brand from API
  async getModels(brandId?: string, query?: string): Promise<PhoneModel[]> {
    try {
      const params = new URLSearchParams()
      if (brandId) params.set("brand", brandId)
      if (query) params.set("q", query)

      const res = await fetch(`/api/models?${params.toString()}`)
      if (!res.ok) throw new Error("Failed to fetch models")
      const json = await res.json()
      return json.data || []
    } catch (err) {
      console.error("API error fetching models:", err)
      return []
    }
  },

  // Calculate live price quote via Backend API
  async calculateQuote(payload: {
    variantId: string
    conditionScores: Record<string, ConditionKey>
    accessories: { charger: boolean; cable: boolean; box: boolean; invoice: boolean }
  }): Promise<Quote | null> {
    try {
      const res = await fetch("/api/pricing/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error("Failed to calculate quote")
      const json = await res.json()
      return json.quote || null
    } catch (err) {
      console.error("API error calculating quote:", err)
      return null
    }
  },

  // Submit order via Backend API
  async submitOrder(orderPayload: any): Promise<{ success: boolean; orderId?: string; order?: Lead }> {
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload),
      })
      if (!res.ok) throw new Error("Failed to submit order")
      return await res.json()
    } catch (err) {
      console.error("API error submitting order:", err)
      return { success: false }
    }
  },

  // Track order by Order ID via Backend API
  async trackOrder(orderId: string): Promise<Lead | null> {
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}`)
      if (!res.ok) throw new Error("Order not found")
      const json = await res.json()
      return json.data || null
    } catch (err) {
      console.error("API error tracking order:", err)
      return null
    }
  },
}
