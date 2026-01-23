import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function JobCardSkeleton() {
    return (
        <Card>
            <CardContent className="p-4 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                <div className="col-span-1">
                    <Skeleton className="w-full h-auto aspect-[4/3] rounded-lg" />
                </div>
                <div className="col-span-1 md:col-span-3 space-y-3">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-4 w-28" />
                    </div>
                    <div className="pt-2">
                        <Skeleton className="h-9 w-28" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
