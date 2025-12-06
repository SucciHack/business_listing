"use client"

import { useState, useCallback } from "react"
import { Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { BusinessCategory } from "@/lib/types"

interface BusinessFiltersProps {
  categories: string[]
  onFilterChange: (searchQuery: string, category?: BusinessCategory) => void
}

export function BusinessFilters({ categories, onFilterChange }: BusinessFiltersProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const handleSearchChange = useCallback(
    (value: string) => {
      setSearchQuery(value)
      onFilterChange(value, selectedCategory ? (selectedCategory as BusinessCategory) : undefined)
    },
    [selectedCategory, onFilterChange],
  )

  const handleCategoryChange = useCallback(
    (value: string) => {
      setSelectedCategory(value)
      onFilterChange(searchQuery, value ? (value as BusinessCategory) : undefined)
    },
    [searchQuery, onFilterChange],
  )

  const handleClearFilters = useCallback(() => {
    setSearchQuery("")
    setSelectedCategory("all")
    onFilterChange("", undefined)
  }, [onFilterChange])

  return (
    <div className="space-y-4 rounded-lg border border-border bg-card p-4">
      <h3 className="font-semibold text-foreground">Filter Businesses</h3>

      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search businesses by name, description, or tags..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>

        <Select value={selectedCategory} onValueChange={handleCategoryChange}>
          <SelectTrigger>
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {(searchQuery || selectedCategory !== "all") && (
          <Button variant="outline" size="sm" onClick={handleClearFilters} className="w-full bg-transparent">
            <X className="mr-2 h-4 w-4" />
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  )
}
