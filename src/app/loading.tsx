export default function Loading() {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col space-y-3 pt-12 md:pt-24 max-w-4xl mx-auto">
                <div className="h-[60px] md:h-[80px] w-full bg-muted animate-pulse rounded-xl" />
                <div className="space-y-2 pt-4">
                    <div className="h-4 bg-muted animate-pulse rounded w-3/4 mx-auto" />
                    <div className="h-4 bg-muted animate-pulse rounded w-1/2 mx-auto" />
                </div>
                <div className="h-[80px] w-full max-w-2xl mx-auto bg-muted animate-pulse rounded-xl mt-8" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="flex flex-col space-y-3">
                        <div className="h-[200px] w-full bg-muted animate-pulse rounded-xl" />
                        <div className="space-y-2">
                            <div className="h-4 bg-muted animate-pulse rounded" />
                            <div className="h-4 bg-muted animate-pulse rounded w-[80%]" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
