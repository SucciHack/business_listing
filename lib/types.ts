export type BusinessCategory =
  | "Restaurants"
  | "Retail"
  | "Services"
  | "Technology"
  | "Healthcare"
  | "Finance"
  | "Education"
  | "Entertainment"

export interface Business {
  id: string
  name: string
  description: string
  category: BusinessCategory
  location: string
  phone: string
  email: string
  website: string
  imageUrl: string
  rating: number
  reviewCount: number
  featured: boolean
  hours: {
    open: string
    close: string
  }
  tags: string[]
}

export interface FilterOptions {
  category?: BusinessCategory
  searchQuery?: string
}
