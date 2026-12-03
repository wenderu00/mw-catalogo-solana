import { Skeleton, SkeletonText } from "@/components/ui/skeleton";

export function CatalogSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="flex flex-col gap-6" role="status" aria-label="Carregando catálogo">
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Skeleton className="h-control" />
        <Skeleton className="h-control" />
      </div>
      <Skeleton className="h-control w-80 max-w-full" />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className="flex flex-col gap-4 rounded-card border border-line p-5">
            <div className="flex gap-2">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6 w-20" />
            </div>
            <Skeleton className="h-6 w-2/3" />
            <SkeletonText lines={2} />
          </li>
        ))}
      </ul>
    </div>
  );
}
