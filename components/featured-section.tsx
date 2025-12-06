import type { Business } from "@/lib/types"
import { BusinessCard } from "./business-card"

interface FeaturedSectionProps {
  businesses: Business[]
}

export function FeaturedSection({ businesses }: FeaturedSectionProps) {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Featured Businesses</h2>
        <p className="mt-2 text-muted-foreground">Discover our handpicked selection of top-rated businesses</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {businesses.map((business) => (
          <BusinessCard key={business.id} business={business} />
        ))}
      </div>
    </section>
  )
}
