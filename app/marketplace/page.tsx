import type { Metadata } from "next"
import { LanguageProvider } from "@/components/language-context"
import { MarketplaceShowcase } from "@/components/marketplace/marketplace-showcase"

export const metadata: Metadata = {
  title: "Marketplace | PENCIL Studio",
  description:
    "Explore PENCIL Studio business platforms, online stores, mobile apps, dashboards and AI systems. Launch a ready solution, customize it or build from scratch.",
}

export default function MarketplaceRoute() {
  return (
    <LanguageProvider>
      <MarketplaceShowcase />
    </LanguageProvider>
  )
}

