export function BusinessCardSkeleton() {
  return (
    <div className="space-y-4 rounded-lg border border-border bg-card p-4">
      <div className="aspect-video animate-pulse rounded-lg bg-muted" />
      <div className="space-y-3">
        <div className="h-6 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
        <div className="h-12 w-full animate-pulse rounded bg-muted" />
      </div>
    </div>
  )
}

export function BusinessListSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <BusinessCardSkeleton key={i} />
      ))}
    </div>
  )
}
