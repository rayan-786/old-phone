import { CheckCircle2, ShieldCheck, Sparkles } from "lucide-react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { MarketComparison, PhoneModel, PhoneVariant, Quote } from "@/lib/types"

type QuoteSummaryProps = {
  model: PhoneModel
  variant: PhoneVariant
  quote: Quote
  comparison: MarketComparison
}

export function QuoteSummary({ model, variant, quote, comparison }: QuoteSummaryProps) {
  return (
    <div className="space-y-4">
      <Card className="overflow-visible border-primary/20 bg-primary text-primary-foreground shadow-lg shadow-primary/10">
        <CardHeader className="gap-4">
          <div className="flex items-center justify-between gap-3">
            <Badge className="border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground">
              <Sparkles className="size-3" />
              Instant estimate
            </Badge>
            <span className="text-xs text-primary-foreground/70">{quote.confidence}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="relative flex size-12 shrink-0 overflow-hidden rounded-xl bg-primary-foreground/10">
              <Image src={model.imageUrl} alt="" fill sizes="48px" className="object-cover" />
            </span>
            <div>
            <CardTitle className="text-sm font-medium text-primary-foreground/75">Your phone could sell for</CardTitle>
            <p className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
              ₹{quote.amount.toLocaleString("en-IN")}
            </p>
            <p className="mt-2 text-sm text-primary-foreground/75">Typical range: {quote.range}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-3 border-t border-primary-foreground/15 pt-4 text-sm sm:grid-cols-3">
          <span className="flex items-center gap-2"><CheckCircle2 className="size-4" /> Free pickup</span>
          <span className="flex items-center gap-2"><CheckCircle2 className="size-4" /> Same-day payment</span>
          <span className="flex items-center gap-2"><ShieldCheck className="size-4" /> No hidden fees</span>
        </CardContent>
      </Card>
      <p className="text-center text-xs text-muted-foreground">
        Estimate for {model.name} · {variant.storage}. Final value is confirmed after a quick pickup inspection.
      </p>
      <Card className="border-border/80 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle className="text-base">A fairer starting point</CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">We checked comparable buyback listings just now.</p>
            </div>
            <Badge variant="outline" className="shrink-0 text-emerald-700">Save ₹{comparison.savings.toLocaleString("en-IN")}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {comparison.listings.map((listing) => (
            <div key={listing.marketplace} className="flex items-center justify-between gap-4 text-sm">
              <div className="min-w-0">
                <p className="font-medium">{listing.marketplace}</p>
                <p className="text-xs text-muted-foreground">{listing.status} · {listing.checkedAt}</p>
              </div>
              <span className="font-semibold">₹{listing.price.toLocaleString("en-IN")}</span>
            </div>
          ))}
          <div className="flex items-center justify-between border-t pt-3 text-sm">
            <span className="font-medium">Your transparent offer</span>
            <span className="text-lg font-semibold text-primary">₹{comparison.yourOffer.toLocaleString("en-IN")}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
