import { Navbar } from "@/components/navbar"
import { FeaturedSection } from "@/components/featured-section"
import { Button } from "@/components/ui/button"
import { getFeaturedBusinesses } from "@/lib/business-data"
import Link from "next/link"
import { ArrowRight, Zap, Search, MapPin } from "lucide-react"

export const metadata = {
  title: "BusinessFind - Discover Local Businesses",
  description: "Browse and discover the best businesses in your area with reviews, ratings, and detailed information.",
}

export default function Home() {
  const featuredBusinesses = getFeaturedBusinesses()

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-transparent px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                Find Your Next <span className="text-primary">Favorite Business</span>
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Explore thousands of businesses, read reviews, and connect with local service providers.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Link href="/businesses">
                  <Button size="lg" className="gap-2">
                    <Search className="h-5 w-5" />
                    Browse All Businesses
                  </Button>
                </Link>
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </div>

              {/* Stats */}
              <div className="mt-16 grid gap-8 sm:grid-cols-3">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">1000+</div>
                  <p className="text-sm text-muted-foreground">Businesses Listed</p>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">50K+</div>
                  <p className="text-sm text-muted-foreground">Active Reviews</p>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">98%</div>
                  <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Section */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <FeaturedSection businesses={featuredBusinesses} />
        </section>

        {/* CTA Section */}
        <section className="bg-primary/10 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl space-y-8 text-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground">Ready to explore more?</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Browse our complete directory with advanced search and filtering options.
              </p>
            </div>

            <Link href="/businesses">
              <Button size="lg" className="gap-2">
                View All Businesses
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground">How It Works</h2>
              <p className="mt-4 text-muted-foreground">Three simple steps to find your perfect business</p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <div className="space-y-4 rounded-lg border border-border p-6">
                <div className="inline-flex items-center justify-center rounded-lg bg-primary/10 p-3">
                  <Search className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Search</h3>
                <p className="text-muted-foreground">Find businesses by name, category, or keywords</p>
              </div>

              <div className="space-y-4 rounded-lg border border-border p-6">
                <div className="inline-flex items-center justify-center rounded-lg bg-primary/10 p-3">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Filter</h3>
                <p className="text-muted-foreground">Narrow down results by category, rating, and location</p>
              </div>

              <div className="space-y-4 rounded-lg border border-border p-6">
                <div className="inline-flex items-center justify-center rounded-lg bg-primary/10 p-3">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Connect</h3>
                <p className="text-muted-foreground">Get details, contact info, and make your choice</p>
              </div>
            </div>
          </div>
        </section>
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
