import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { SafeImage } from '@/components/SafeImage';
import { IProperty, Property } from '@/models/Property';
import dbConnect from '@/lib/mongodb';
import FilterSidebar from './FilterSidebar';

export const metadata = {
    title: 'Find Properties | VibeStay',
    description: 'Browse verified PGs, Hostels, and Apartments.',
};

export const dynamic = 'force-dynamic';

export default async function ListingsPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    // 1. Await Next 15 Search Params Promise
    const resolvedParams = await searchParams;

    // 2. Extract filter values from URL
    const city = resolvedParams.city as string;
    const type = resolvedParams.type as string; // 'pg,hostel'
    const roomType = resolvedParams.roomType as string;
    const gender = resolvedParams.gender as string;
    const minPrice = resolvedParams.minPrice ? Number(resolvedParams.minPrice) : undefined;
    const maxPrice = resolvedParams.maxPrice ? Number(resolvedParams.maxPrice) : undefined;
    const amenitiesStr = resolvedParams.amenities as string;
    const pageStr = resolvedParams.page as string;

    const page = pageStr ? parseInt(pageStr) : 1;
    const limit = 9;
    const skip = (page - 1) * limit;

    // 3. Connect to DB and Build Dynamic MongoDB Query
    await dbConnect();

    const query: Record<string, any> = {};

    // Only apply filters if they are provided
    if (city) {
        query['location.city'] = { $regex: city, $options: 'i' }; // Case-insensitive exact/partial match
    }

    if (type) {
        query.type = { $in: type.split(',') }; // Handle multiple property types
    }

    if (roomType) {
        query.roomType = roomType;
    }

    if (gender && gender !== 'any') {
        query.genderPreference = { $in: [gender, 'any'] }; // Also show properties open to 'any'
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
        query.price = {};
        if (minPrice !== undefined) query.price.$gte = minPrice;
        if (maxPrice !== undefined) query.price.$lte = maxPrice;
    }

    if (amenitiesStr) {
        const amenitiesList = amenitiesStr.split(',');
        query.amenities = { $all: amenitiesList }; // Must contain ALL selected amenities
    }

    // 4. Fetch Results & Pagination count
    const properties = await Property.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean();

    const totalProperties = await Property.countDocuments(query);
    const totalPages = Math.ceil(totalProperties / limit);

    // 5. Helper function to generate pagination URLs
    const createPageUrl = (newPage: number) => {
        const params = new URLSearchParams();
        if (city) params.set('city', city);
        if (type) params.set('type', type);
        if (roomType) params.set('roomType', roomType);
        if (gender) params.set('gender', gender);
        if (minPrice) params.set('minPrice', minPrice.toString());
        if (maxPrice) params.set('maxPrice', maxPrice.toString());
        if (amenitiesStr) params.set('amenities', amenitiesStr);
        params.set('page', newPage.toString());
        return `/listings?${params.toString()}`;
    };

    return (
        <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-6">
            {/* Sidebar Filters Client Component */}
            <FilterSidebar />

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-h-[80vh]">
                <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold">Properties in India</h1>
                        <p className="text-muted-foreground text-sm mt-1">
                            Showing {Math.min(skip + 1, totalProperties)} - {Math.min(skip + properties.length, totalProperties)} of {totalProperties} results
                        </p>
                    </div>
                </div>

                {properties.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-12 mt-10 border border-dashed border-border/50 rounded-2xl bg-card">
                        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                            <MapPin className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <h2 className="text-xl font-bold mb-2">No properties found</h2>
                        <p className="text-muted-foreground max-w-sm mb-6">
                            We couldn&apos;t find any properties matching your current filters. Try adjusting your budget, location, or amenities.
                        </p>
                        <Link href="/listings">
                            <Button>Clear All Filters</Button>
                        </Link>
                    </div>
                ) : (
                    <>
                        {/* Listings Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                            {properties.map((property: any) => (
                                <Card key={property._id.toString()} className="overflow-hidden border-border/50 hover:shadow-lg transition-shadow group flex flex-col h-full bg-card">
                                    <div className="relative h-48 overflow-hidden shrink-0">
                                        <SafeImage
                                            src={property.images?.[0]}
                                            alt={property.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                        <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                                            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                            4.5
                                        </div>
                                        <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
                                            <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded shadow-sm uppercase tracking-wider">
                                                {property.type}
                                            </span>
                                            <span className="bg-background/90 text-foreground text-xs font-medium px-2 py-1 rounded shadow-sm capitalize">
                                                {property.genderPreference}
                                            </span>
                                        </div>
                                    </div>
                                    <CardContent className="p-4 flex flex-col flex-1">
                                        <h3 className="font-semibold text-lg line-clamp-1 mb-1" title={property.title}>
                                            {property.title}
                                        </h3>
                                        <div className="flex items-center text-muted-foreground text-sm mb-3">
                                            <MapPin className="w-3 h-3 mr-1 shrink-0" />
                                            <span className="truncate">{property.location?.city || 'Unknown Location'}</span>
                                        </div>

                                        <div className="flex flex-wrap gap-1 mb-4">
                                            {property.amenities?.slice(0, 3).map((amenity: string) => (
                                                <span key={amenity} className="text-[10px] bg-secondary text-secondary-foreground px-2 py-1 rounded-sm font-medium">
                                                    {amenity}
                                                </span>
                                            ))}
                                            {property.amenities?.length > 3 && (
                                                <span className="text-[10px] bg-secondary text-secondary-foreground px-2 py-1 rounded-sm font-medium">
                                                    +{property.amenities.length - 3}
                                                </span>
                                            )}
                                        </div>

                                        <div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between">
                                            <div className="flex flex-col">
                                                <span className="text-[10px] text-muted-foreground uppercase tracking-widest mb-0.5">Starting from</span>
                                                <div>
                                                    <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                                                        ₹{property.price?.toLocaleString('en-IN') || property.price}
                                                    </span>
                                                    <span className="text-xs text-muted-foreground">/mo</span>
                                                </div>
                                            </div>
                                            <Link href={`/property/${property._id.toString()}`}>
                                                <Button variant="outline" size="sm" className="rounded-lg shadow-sm hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                                                    View
                                                </Button>
                                            </Link>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="mt-auto pb-4 flex justify-between items-center border-t border-border pt-6">
                                <Link
                                    href={page > 1 ? createPageUrl(page - 1) : '#'}
                                    className={page <= 1 ? 'pointer-events-none opacity-50' : ''}
                                >
                                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                                        <ChevronLeft className="w-4 h-4" /> Previous
                                    </Button>
                                </Link>

                                <span className="text-sm font-medium text-muted-foreground">
                                    Page {page} of {totalPages}
                                </span>

                                <Link
                                    href={page < totalPages ? createPageUrl(page + 1) : '#'}
                                    className={page >= totalPages ? 'pointer-events-none opacity-50' : ''}
                                >
                                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                                        Next <ChevronRight className="w-4 h-4" />
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </>
                )}
            </main>
        </div>
    );
}
