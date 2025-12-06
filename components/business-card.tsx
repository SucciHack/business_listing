import Link from "next/link"
import type { Business } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Phone } from "lucide-react"

interface BusinessCardProps {
  business: Business
}

export function BusinessCard({ business }: BusinessCardProps) {
  return (
    <Link href={`/businesses/${business.id}`}>
      <Card className="h-full overflow-hidden transition-all hover:shadow-lg hover:scale-105">
        <div className="aspect-video overflow-hidden bg-muted">
          <img
            src={business.imageUrl || "/placeholder.svg"}
            alt={business.name}
            className="h-full w-full object-cover"
          />
        </div>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <CardTitle className="line-clamp-2">{business.name}</CardTitle>
              <CardDescription className="mt-1">{business.category}</CardDescription>
            </div>
            <Badge variant="secondary" className="whitespace-nowrap">
              <Star className="mr-1 inline h-3 w-3 fill-current" />
              {business.rating.toFixed(1)}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="line-clamp-2 text-sm text-muted-foreground">{business.description}</p>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 flex-shrink-0" />
              <span className="line-clamp-1">{business.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone className="h-4 w-4 flex-shrink-0" />
              <span>{business.phone}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1 pt-2">
            {business.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
