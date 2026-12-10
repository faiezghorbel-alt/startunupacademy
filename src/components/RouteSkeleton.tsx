import { Skeleton } from "@/components/ui/skeleton";

/** Placeholder shown while a page (and its course data) is being downloaded. */
export default function RouteSkeleton() {
  return (
    <div className="min-h-screen bg-background" role="status" aria-label="Chargement de la page" data-testid="route-skeleton">
      <div className="border-b border-border">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Skeleton className="h-8 w-36" />
          <Skeleton className="hidden h-8 w-96 md:block" />
          <Skeleton className="h-8 w-24" />
        </div>
      </div>
      <div className="container space-y-6 py-8">
        <Skeleton className="h-10 w-2/3 max-w-xl" />
        <Skeleton className="h-5 w-full max-w-2xl" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
        <Skeleton className="h-72 w-full" />
      </div>
    </div>
  );
}
