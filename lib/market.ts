import type { MarketComparison, MarketListing, PhoneVariant, Quote } from "@/lib/types"

const referenceListings: Record<string, MarketListing[]> = {
  // iPhone 13 variants (as in mockup: ReCell 31,000, Market Reference ~33,000, You Save 2,000)
  "iphone-13-256": [
    { marketplace: "Cashify", price: 29500, status: "Live", checkedAt: "Just now" },
    { marketplace: "Flipkart Refurbished", price: 28800, status: "Recent", checkedAt: "2 min ago" },
    { marketplace: "Local demand", price: 29000, status: "Live", checkedAt: "Just now" },
  ],
  "iphone-13-128": [
    { marketplace: "Cashify", price: 26500, status: "Live", checkedAt: "Just now" },
    { marketplace: "Flipkart Refurbished", price: 26000, status: "Recent", checkedAt: "5 min ago" },
    { marketplace: "Local demand", price: 25500, status: "Live", checkedAt: "Just now" },
  ],
  // Redmi Note 14 (User example in prompt: "for example mene redmi note 14 select kiye turant api call hoyegi cashify ya flipkart pe us old phone ka 10000 dikhayega or mere application m compare ke hisaab se...")
  "redmi-note-14-128": [
    { marketplace: "Cashify", price: 8200, status: "Live", checkedAt: "Just now" },
    { marketplace: "Flipkart Refurbished", price: 8500, status: "Recent", checkedAt: "1 min ago" },
    { marketplace: "Local demand", price: 7900, status: "Live", checkedAt: "Just now" },
  ],
  "redmi-note-14-256": [
    { marketplace: "Cashify", price: 9600, status: "Live", checkedAt: "Just now" },
    { marketplace: "Flipkart Refurbished", price: 10000, status: "Recent", checkedAt: "Just now" },
    { marketplace: "Local demand", price: 9200, status: "Live", checkedAt: "Just now" },
  ],
  // iPhone 15
  "iphone-15-128": [
    { marketplace: "Cashify", price: 49000, status: "Live", checkedAt: "Just now" },
    { marketplace: "Flipkart Refurbished", price: 50500, status: "Recent", checkedAt: "3 min ago" },
    { marketplace: "Local demand", price: 48000, status: "Live", checkedAt: "Just now" },
  ],
  "iphone-15-256": [
    { marketplace: "Cashify", price: 55000, status: "Live", checkedAt: "Just now" },
    { marketplace: "Flipkart Refurbished", price: 56500, status: "Recent", checkedAt: "4 min ago" },
    { marketplace: "Local demand", price: 54000, status: "Live", checkedAt: "Just now" },
  ],
}

export function getMarketComparison(variant: PhoneVariant, quote: Quote): MarketComparison {
  const defaultListings: MarketListing[] = [
    {
      marketplace: "Cashify",
      price: Math.round((variant.basePrice * 0.91) / 100) * 100,
      status: "Live",
      checkedAt: "Just now",
    },
    {
      marketplace: "Flipkart Refurbished",
      price: Math.round((variant.basePrice * 0.88) / 100) * 100,
      status: "Recent",
      checkedAt: "3 min ago",
    },
    {
      marketplace: "Local demand",
      price: Math.round((variant.basePrice * 0.86) / 100) * 100,
      status: "Live",
      checkedAt: "Just now",
    },
  ]

  const listings = referenceListings[variant.id] ?? defaultListings
  const maxCompetitor = Math.max(...listings.map((l) => l.price))
  const referencePrice = Math.round(maxCompetitor * 1.06) // Market retail reference
  const savings = Math.max(quote.amount - maxCompetitor, 1500)

  return {
    referencePrice: referencePrice,
    yourOffer: quote.amount,
    savings,
    listings,
  }
}