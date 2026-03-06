import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Star, User, Home, ShieldCheck, CheckCircle2, ChevronRight, Phone, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { BookingFlow } from '@/components/BookingFlow';
import { SafeImage } from '@/components/SafeImage';
import { Property } from '@/models/Property';
import dbConnect from '@/lib/mongodb';
import { Types } from 'mongoose';
import PropertyMap from '@/components/PropertyMap';

export const dynamic = 'force-dynamic';

async function getProperty(id: string) {
    try {
        if (!Types.ObjectId.isValid(id)) return null;
        await dbConnect();
        const property = await Property.findById(id).populate('owner', 'name image email joined verified').lean();
        if (!property) return null;

        return {
            ...property,
            _id: property._id.toString(),
            owner: property.owner ? {
                ...(property.owner as any),
                _id: (property.owner as any)._id?.toString()
            } : null,
            createdAt: property.createdAt?.toISOString(),
            updatedAt: property.updatedAt?.toISOString()
        };
    } catch (error) {
        console.error("Error fetching property DB:", error);
        return null;
    }
}

export default async function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const property = await getProperty(id);

    if (!property) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-2xl font-bold">Property Not Found</h1>
                <Link href="/listings" className="text-primary hover:underline mt-4 inline-block">Return to Listings</Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl">
            {/* Breadcrumbs */}
            <nav className="flex items-center text-sm text-muted-foreground mb-6">
                <Link href="/" className="hover:text-foreground">Home</Link>
                <ChevronRight className="w-4 h-4 mx-1" />
                <Link href="/listings" className="hover:text-foreground">Properties</Link>
                <ChevronRight className="w-4 h-4 mx-1" />
                <span className="text-foreground font-medium truncate">{property.title}</span>
            </nav>

            {/* Header Info */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
                <div>
                    <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" />{property.location?.city}</span>
                        <span className="flex items-center text-foreground font-medium bg-secondary px-2 py-0.5 rounded-full">
                            <Star className="w-3.5 h-3.5 mr-1 text-yellow-500 fill-yellow-500" />
                            4.5 (24 reviews)
                        </span>
                        <span className="flex items-center gap-2">
                            <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400 px-2 py-0.5 rounded text-xs font-semibold capitalize tracking-widest">{property.type}</span>
                            <span className="bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 px-2 py-0.5 rounded text-xs font-semibold capitalize">{property.genderPreference}</span>
                        </span>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">Share</Button>
                    <Button variant="outline" size="sm">Save</Button>
                </div>
            </div>

            {/* Image Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 mb-8 h-[300px] md:h-[400px] rounded-xl overflow-hidden relative">
                <div className="md:col-span-2 relative h-full">
                    <SafeImage src={property.images?.[0]} alt="Property Main" fill priority sizes="(max-width: 768px) 100vw, 66vw" className="object-cover hover:scale-105 transition-transform duration-500 cursor-pointer" />
                </div>
                <div className="hidden md:flex flex-col gap-2 md:gap-4 h-full">
                    <div className="relative w-full h-[calc(50%-0.25rem)] md:h-[calc(50%-0.5rem)]">
                        <SafeImage src={property.images?.[1]} fallbackSrc="https://images.unsplash.com/photo-1502672260266-1c1c24240938?q=80&w=2070&auto=format&fit=crop" alt="Property Detail 1" fill sizes="33vw" className="object-cover hover:scale-105 transition-transform duration-500 cursor-pointer" />
                    </div>
                    <div className="relative w-full h-[calc(50%-0.25rem)] md:h-[calc(50%-0.5rem)]">
                        <SafeImage src={property.images?.[2]} fallbackSrc="https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=2070&auto=format&fit=crop" alt="Property Detail 2" fill sizes="33vw" className="object-cover hover:scale-105 transition-transform duration-500 cursor-pointer" />
                    </div>
                </div>
                <div className="absolute bottom-4 right-4">
                    <Button variant="outline" size="sm" className="shadow-lg backdrop-blur text-xs font-semibold rounded-full">
                        <Home className="w-4 h-4 mr-2" /> View 360° Tour
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <section>
                        <h2 className="text-2xl font-bold mb-4">About this property</h2>
                        <p className="text-muted-foreground leading-relaxed">{property.description}</p>
                    </section>

                    <hr className="border-border/60" />

                    <section>
                        <h2 className="text-2xl font-bold mb-4">Amenities</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {property.amenities?.map((amenity: string) => (
                                <div key={amenity} className="flex items-center gap-2 text-muted-foreground">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                                    <span className="text-sm">{amenity}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <hr className="border-border/60" />

                    <section>
                        <h2 className="text-2xl font-bold mb-4">Location</h2>
                        <p className="text-muted-foreground mb-4">{property.location?.address}</p>
                        <div className="w-full h-80 rounded-xl relative z-0">
                            <PropertyMap
                                lat={property.location?.coordinates?.lat}
                                lng={property.location?.coordinates?.lng}
                                address={`${property.location?.city}, ${property.location?.state}`}
                            />
                        </div>
                    </section>
                </div>

                {/* Sidebar Booking Card */}
                <aside className="lg:col-span-1">
                    <div className="sticky top-20">
                        <Card className="border-border/50 shadow-xl rounded-xl overflow-hidden">
                            <CardContent className="p-0">
                                <div className="p-6 border-b border-border/50 bg-secondary/10">
                                    <BookingFlow propertyId={id} price={property.price} />
                                </div>

                                <div className="p-6 bg-secondary/30">
                                    <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Hosted By</h3>
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center shrink-0">
                                            <User className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold flex items-center gap-1">
                                                {property.owner?.name || 'Unknown Host'}
                                                {property.owner?.verified && <ShieldCheck className="w-4 h-4 text-blue-500" />}
                                            </h4>
                                            <p className="text-xs text-muted-foreground">Joined in {property.owner?.joined || 'Unknown'}</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-2">
                                        <Button variant="outline" className="flex-1 bg-background text-xs h-9">
                                            <Phone className="w-3.5 h-3.5 mr-2" /> Call
                                        </Button>
                                        <Button variant="outline" className="flex-1 bg-background text-xs h-9">
                                            <MessageSquare className="w-3.5 h-3.5 mr-2" /> Message
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </aside>
            </div>
        </div>
    );
}
