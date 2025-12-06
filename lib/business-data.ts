import type { Business } from "./types"

export const businesses: Business[] = [
  {
    id: "1",
    name: "Sunset Bistro",
    description: "Fine dining restaurant with Mediterranean cuisine and an extensive wine collection.",
    category: "Restaurants",
    location: "123 Main St, San Francisco, CA",
    phone: "(555) 123-4567",
    email: "info@sunsetbistro.com",
    website: "www.sunsetbistro.com",
    imageUrl: "/upscale-restaurant-dining.jpg",
    rating: 4.8,
    reviewCount: 324,
    featured: true,
    hours: { open: "5:00 PM", close: "11:00 PM" },
    tags: ["dining", "wine", "mediterranean", "upscale"],
  },
  {
    id: "2",
    name: "TechHub Solutions",
    description: "Leading software development and IT consulting firm specializing in cloud solutions.",
    category: "Technology",
    location: "456 Tech Park Ave, San Francisco, CA",
    phone: "(555) 234-5678",
    email: "contact@techhub.com",
    website: "www.techhub.com",
    imageUrl: "/modern-tech-office-workspace.jpg",
    rating: 4.6,
    reviewCount: 89,
    featured: true,
    hours: { open: "9:00 AM", close: "6:00 PM" },
    tags: ["software", "consulting", "cloud", "development"],
  },
  {
    id: "3",
    name: "Wellness Medical Center",
    description: "Comprehensive healthcare facility offering primary care, diagnostics, and specialist services.",
    category: "Healthcare",
    location: "789 Health Blvd, San Francisco, CA",
    phone: "(555) 345-6789",
    email: "appointments@wellness-med.com",
    website: "www.wellness-med.com",
    imageUrl: "/modern-medical-clinic.jpg",
    rating: 4.7,
    reviewCount: 567,
    featured: true,
    hours: { open: "8:00 AM", close: "5:00 PM" },
    tags: ["healthcare", "medical", "doctors", "clinic"],
  },
  {
    id: "4",
    name: "Fashion Forward Boutique",
    description: "Curated fashion boutique featuring contemporary designer clothing and accessories.",
    category: "Retail",
    location: "321 Fashion St, San Francisco, CA",
    phone: "(555) 456-7890",
    email: "hello@fashionforward.com",
    website: "www.fashionforward.com",
    imageUrl: "/upscale-fashion-boutique-store.jpg",
    rating: 4.5,
    reviewCount: 234,
    featured: false,
    hours: { open: "10:00 AM", close: "7:00 PM" },
    tags: ["fashion", "clothing", "designer", "accessories"],
  },
  {
    id: "5",
    name: "Quantum Finance Group",
    description: "Investment advisory and wealth management services for individuals and corporations.",
    category: "Finance",
    location: "654 Financial Plaza, San Francisco, CA",
    phone: "(555) 567-8901",
    email: "invest@quantumfinance.com",
    website: "www.quantumfinance.com",
    imageUrl: "/professional-financial-office.png",
    rating: 4.9,
    reviewCount: 156,
    featured: true,
    hours: { open: "9:00 AM", close: "5:00 PM" },
    tags: ["finance", "investment", "wealth", "advisory"],
  },
  {
    id: "6",
    name: "Scholar Academy",
    description: "Premier educational institution offering tutoring, test prep, and enrichment programs.",
    category: "Education",
    location: "987 Education Lane, San Francisco, CA",
    phone: "(555) 678-9012",
    email: "enroll@scholaracademy.com",
    website: "www.scholaracademy.com",
    imageUrl: "/educational-institution-campus.jpg",
    rating: 4.7,
    reviewCount: 412,
    featured: false,
    hours: { open: "3:00 PM", close: "8:00 PM" },
    tags: ["education", "tutoring", "test-prep", "learning"],
  },
  {
    id: "7",
    name: "Cosmic Cinema",
    description: "Luxury movie theater with premium sound system and gourmet concessions.",
    category: "Entertainment",
    location: "159 Entertainment Blvd, San Francisco, CA",
    phone: "(555) 789-0123",
    email: "info@cosmiccinema.com",
    website: "www.cosmiccinema.com",
    imageUrl: "/luxury-movie-theater-cinema.jpg",
    rating: 4.6,
    reviewCount: 678,
    featured: true,
    hours: { open: "10:00 AM", close: "11:00 PM" },
    tags: ["entertainment", "movies", "cinema", "luxury"],
  },
  {
    id: "8",
    name: "Artisan Services Co.",
    description: "Professional services including plumbing, electrical, HVAC, and general contracting.",
    category: "Services",
    location: "753 Service Road, San Francisco, CA",
    phone: "(555) 890-1234",
    email: "service@artisanservices.com",
    website: "www.artisanservices.com",
    imageUrl: "/professional-handyman-services.jpg",
    rating: 4.4,
    reviewCount: 523,
    featured: false,
    hours: { open: "7:00 AM", close: "5:00 PM" },
    tags: ["services", "plumbing", "electrical", "maintenance"],
  },
]

export function getAllBusinesses(): Business[] {
  return businesses
}

export function getBusinessById(id: string): Business | undefined {
  return businesses.find((b) => b.id === id)
}

export function getCategories(): string[] {
  const categories = new Set(businesses.map((b) => b.category))
  return Array.from(categories).sort()
}

export function getFeaturedBusinesses(): Business[] {
  return businesses.filter((b) => b.featured)
}

export function searchBusinesses(query: string): Business[] {
  const lowerQuery = query.toLowerCase()
  return businesses.filter(
    (b) =>
      b.name.toLowerCase().includes(lowerQuery) ||
      b.description.toLowerCase().includes(lowerQuery) ||
      b.tags.some((tag) => tag.toLowerCase().includes(lowerQuery)),
  )
}

export function filterBusinessesByCategory(category: string): Business[] {
  return businesses.filter((b) => b.category === category)
}
