import type { Metadata } from "next"
import { PortRouter } from "@/components/port-router"

export const metadata: Metadata = {
  title: "ReCell | Sell Old Phone Online – Best Price, Free Doorstep Pickup & Instant Payment",
  description:
    "Sell your old smartphone in 60 seconds with ReCell. Best market price comparison against Cashify and Flipkart, free doorstep inspection, and instant UPI/bank payment.",
}

export default function Home() {
  return <PortRouter />
}

