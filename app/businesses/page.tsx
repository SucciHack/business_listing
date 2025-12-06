"use client"

import { useState, useMemo } from "react"
import { Navbar } from "@/components/navbar"
import { BusinessFilters } from "@/components/business-filters"
import { BusinessCard } from "@/components/business-card"
import { ErrorBoundary } from "@/components/error-boundary"
import { getAllBusinesses, getCategories, searchBusinesses } from "@/lib/business-data"
import type { BusinessCategory } from "@/lib/types"

export default function BusinessesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<BusinessCategory | undefined>()

  const categories = getCategories()
  const allBusinesses = getAllBusinesses()

  const filteredBusinesses = useMemo(() => {
    let results = allBusinesses

    // Apply search filter
    if (searchQuery) {
      results = searchBusinesses(searchQuery)
    }

    // Apply category filter
    if (selectedCategory) {
      results = results.filter((b) => b.category === selectedCategory)
    }

    return results
  }, [searchQuery, selectedCategory])

  const handleFilterChange = (query: string, category?: BusinessCategory) => {
    setSearchQuery(query)
    setSelectedCategory(category)
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Browse Businesses</h1>
            <p className="mt-2 text-muted-foreground">
              {filteredBusinesses.length} business{filteredBusinesses.length !== 1 ? "es" : ""} found
            </p>
          </div>

          {/* Layout */}
          <div className="grid gap-8 lg:grid-cols-4">
            {/* Filters Sidebar */}
            <ErrorBoundary>
              <aside className="lg:col-span-1">
                <BusinessFilters categories={categories} onFilterChange={handleFilterChange} />
              </aside>
            </ErrorBoundary>

            {/* Business Grid */}
            <div className="lg:col-span-3">
              <ErrorBoundary>
                {filteredBusinesses.length > 0 ? (
                  <div className="grid gap-6 md:grid-cols-2">
                    {filteredBusinesses.map((business) => (
                      <BusinessCard key={business.id} business={business} />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-border bg-card p-12 text-center">
                    <div className="text-lg font-semibold text-foreground">No businesses found</div>
                    <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
                  </div>
                )}
              </ErrorBoundary>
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
