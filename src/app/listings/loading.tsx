import { Skeleton } from "@/components/ui/skeleton";
import { Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Loading() {
    return (
        <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-6 animate-pulse">
            {/* Sidebar Skeleton */}
            <aside className="w-full md:w-72 shrink-0">
                <div className="bg-card border border-border/50 rounded-xl p-5 shadow-sm h-[80vh]">
                    <div className="flex items-center gap-2 mb-6">
                        <Filter className="w-5 h-5 text-muted-foreground" />
                        <Skeleton className="h-6 w-24" />
                    </div>
                    <div className="space-y-8">
                        <div>
                            <Skeleton className="h-4 w-20 mb-3" />
                            <Skeleton className="h-10 w-full rounded-md" />
                        </div>
                        <div>
                            <Skeleton className="h-4 w-24 mb-3" />
                            <div className="flex gap-2">
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                            </div>
                        </div>
                        <div>
                            <Skeleton className="h-4 w-20 mb-3" />
                            <Skeleton className="h-5 w-24 mb-2" />
                            <Skeleton className="h-5 w-24 mb-2" />
                            <Skeleton className="h-5 w-24 mb-2" />
                        </div>
                        <Skeleton className="h-12 w-full mt-6 rounded-md" />
                    </div>
                </div>
            </aside>

            {/* Main Content Skeleton */}
            <main className="flex-1">
                <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <Skeleton className="h-8 w-64" />
                    <div className="relative w-full sm:w-72">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input disabled placeholder="" className="pl-9 bg-card" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="bg-card rounded-xl border border-border/50 overflow-hidden shadow-sm">
                            <Skeleton className="h-48 w-full rounded-none" />
                            <div className="p-4 flex flex-col gap-3">
                                <Skeleton className="h-5 w-3/4" />
                                <Skeleton className="h-3 w-1/2" />
                                <div className="flex gap-2 mt-2">
                                    <Skeleton className="h-5 w-12 rounded" />
                                    <Skeleton className="h-5 w-16 rounded" />
                                </div>
                                <div className="mt-4 pt-4 border-t border-border/50 flex justify-between items-center">
                                    <div className="space-y-1">
                                        <Skeleton className="h-3 w-16" />
                                        <Skeleton className="h-6 w-20" />
                                    </div>
                                    <Skeleton className="h-9 w-24 rounded-lg" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
