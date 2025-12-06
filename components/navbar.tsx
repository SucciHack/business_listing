"use client"

import Link from "next/link"
import { Search } from "lucide-react"

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-2xl">
            <div className="rounded-lg bg-primary p-2">
              <Search className="text-primary-foreground" size={20} />
            </div>
            <span>BusinessFind</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link
              href="/businesses"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Browse
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
