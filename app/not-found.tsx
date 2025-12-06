import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center px-4">
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-6xl font-bold text-foreground">404</h1>
            <h2 className="text-2xl font-semibold text-foreground">Business Not Found</h2>
            <p className="text-muted-foreground max-w-sm">
              The business you're looking for doesn't exist or may have been removed.
            </p>
          </div>
          <Link href="/businesses">
            <Button>Browse All Businesses</Button>
          </Link>
        </div>
      </main>
    </>
  )
}
