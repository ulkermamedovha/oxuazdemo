import { Card, CardContent } from "/src/components/ui/card";
import { Skeleton } from "/src/components/ui/skeleton";

export function NewsCardSkeleton() {
  return (
    <Card className="overflow-hidden rounded-xl py-0">
      <Skeleton className="aspect-[16/10] w-full rounded-none" />

      <CardContent className="flex flex-col gap-4 p-4">
        <div className="space-y-2">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-[90%]" />
          <Skeleton className="h-5 w-[60%]" />
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3">
          <Skeleton className="h-4 w-20" />
          <div className="flex gap-3">
            <Skeleton className="h-4 w-10" />
            <Skeleton className="h-4 w-10" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
