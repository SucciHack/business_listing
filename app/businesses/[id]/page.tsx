import { getBusinessById, getAllBusinesses } from "@/lib/business-data"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, MapPin, Phone, Mail, Globe, Clock, Users, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface BusinessDetailPageProps {
  params: Promise<{
    id: string
  }>
}

export async function generateStaticParams() {
  const businesses = getAllBusinesses()
  return businesses.map((business) => ({
    id: business.id,
  }))
}

export async function generateMetadata({ params }: BusinessDetailPageProps) {
  const { id } = await params
  const business = getBusinessById(id)

  if (!business) {
    return {
      title: "Business Not Found",
    }
  }

  return {
    title: `${business.name} - BusinessFind`,
    description: business.description,
  }
}

export default async function BusinessDetailPage({ params }: BusinessDetailPageProps) {
  const { id } = await params
  const business = getBusinessById(id)

  if (!business) {
    notFound()
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Link href="/businesses">
            <Button variant="ghost" className="mb-6 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Businesses
            </Button>
          </Link>

          {/* Business Header */}
          <div className="space-y-6">
            {/* Hero Image */}
            <div className="aspect-video overflow-hidden rounded-lg bg-muted">
              <img
                src={business.imageUrl || "/placeholder.svg"}
                alt={business.name}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Business Info */}
            <div className="space-y-4">
              <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                <div>
                  <h1 className="text-4xl font-bold tracking-tight text-foreground">{business.name}</h1>
                  <p className="mt-2 text-muted-foreground">{business.category}</p>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2">
                  <Star className="h-5 w-5 fill-primary text-primary" />
                  <div>
                    <div className="font-bold text-foreground">{business.rating.toFixed(1)}</div>
                    <div className="text-xs text-muted-foreground">{business.reviewCount} reviews</div>
                  </div>
                </div>
              </div>

              <p className="text-lg text-foreground">{business.description}</p>
            </div>

            {/* Contact & Details Grid */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Address</div>
                      <div className="text-sm text-muted-foreground">{business.location}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Phone</div>
                      <a href={`tel:${business.phone}`} className="text-sm text-primary hover:underline">
                        {business.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Email</div>
                      <a href={`mailto:${business.email}`} className="text-sm text-primary hover:underline">
                        {business.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Website</div>
                      <a
                        href={`https://${business.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:underline"
                      >
                        {business.website}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Business Hours */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Business Hours</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-primary" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Hours</div>
                      <div className="text-sm text-muted-foreground">
                        {business.hours.open} - {business.hours.close}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">Rating</span>
                      <span className="font-bold text-primary">{business.rating.toFixed(1)}/5.0</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${(business.rating / 5) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <Users className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">{business.reviewCount} verified reviews</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Tags/Services */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Services & Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {business.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={`tel:${business.phone}`} className="flex-1">
                <Button className="w-full" size="lg">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </Button>
              </a>
              <a href={`mailto:${business.email}`} className="flex-1">
                <Button variant="outline" className="w-full bg-transparent" size="lg">
                  <Mail className="mr-2 h-5 w-5" />
                  Email
                </Button>
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm text-muted-foreground">© 2025 BusinessFind. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
