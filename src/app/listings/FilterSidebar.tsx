'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MapPin, Filter } from 'lucide-react';

export default function FilterSidebar() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // Initialize state from URL
    const [city, setCity] = useState(searchParams.get('city') || '');
    const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
    const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
    const [roomType, setRoomType] = useState(searchParams.get('roomType') || '');
    const [gender, setGender] = useState(searchParams.get('gender') || '');
    const [propertyTypes, setPropertyTypes] = useState<string[]>(
        searchParams.get('type')?.split(',') || []
    );
    const [amenities, setAmenities] = useState<string[]>(
        searchParams.get('amenities')?.split(',') || []
    );

    const availableAmenities = ['WiFi', 'AC', 'Washing Machine', 'Gym', 'Food Included', 'Power Backup'];

    const handleTypeChange = (type: string) => {
        setPropertyTypes(prev =>
            prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
        );
    };

    const handleAmenityChange = (amenity: string) => {
        setAmenities(prev =>
            prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
        );
    };

    const applyFilters = () => {
        const params = new URLSearchParams();

        if (city) params.set('city', city);
        if (minPrice) params.set('minPrice', minPrice);
        if (maxPrice) params.set('maxPrice', maxPrice);
        if (roomType) params.set('roomType', roomType);
        if (gender) params.set('gender', gender);
        if (propertyTypes.length > 0) params.set('type', propertyTypes.join(','));
        if (amenities.length > 0) params.set('amenities', amenities.join(','));

        params.set('page', '1'); // Reset pagination when filtering

        router.push(`/listings?${params.toString()}`);
    };

    // Keep state in sync with URL if user uses back button
    useEffect(() => {
        setCity(searchParams.get('city') || '');
        setMinPrice(searchParams.get('minPrice') || '');
        setMaxPrice(searchParams.get('maxPrice') || '');
        setRoomType(searchParams.get('roomType') || '');
        setGender(searchParams.get('gender') || '');
        setPropertyTypes(searchParams.get('type')?.split(',').filter(Boolean) || []);
        setAmenities(searchParams.get('amenities')?.split(',').filter(Boolean) || []);
    }, [searchParams]);

    return (
        <aside className="w-full md:w-72 shrink-0">
            <div className="sticky top-20 bg-card border border-border/50 rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-6 text-xl font-bold text-foreground">
                    <Filter className="w-5 h-5" />
                    Filters
                </div>

                <div className="space-y-6">
                    {/* Location */}
                    <div>
                        <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Location</h3>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                                placeholder="City or area"
                                className="pl-9 bg-background focus:ring-primary"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Budget */}
                    <div>
                        <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Budget (₹/month)</h3>
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                placeholder="Min"
                                className="w-full bg-background focus:ring-primary"
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                            />
                            <span className="text-muted-foreground">-</span>
                            <Input
                                type="number"
                                placeholder="Max"
                                className="w-full bg-background focus:ring-primary"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Property Type */}
                    <div>
                        <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Property Type</h3>
                        <div className="space-y-2">
                            {['pg', 'hostel', 'apartment'].map((type) => (
                                <label key={type} className="flex items-center gap-2 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={propertyTypes.includes(type)}
                                        onChange={() => handleTypeChange(type)}
                                        className="rounded border-border text-primary focus:ring-primary w-4 h-4"
                                    />
                                    <span className="text-sm capitalize group-hover:text-primary transition-colors">{type}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Room Type */}
                    <div>
                        <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Room Type</h3>
                        <select
                            className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                            value={roomType}
                            onChange={(e) => setRoomType(e.target.value)}
                        >
                            <option value="">Any Room Type</option>
                            <option value="single">Single Room</option>
                            <option value="double">Double Sharing</option>
                            <option value="shared">3+ Sharing</option>
                        </select>
                    </div>

                    {/* Gender Preference */}
                    <div>
                        <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Gender Preference</h3>
                        <select
                            className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                            value={gender}
                            onChange={(e) => setGender(e.target.value)}
                        >
                            <option value="">Any</option>
                            <option value="male">Boys Only</option>
                            <option value="female">Girls Only</option>
                            <option value="any">Co-ed</option>
                        </select>
                    </div>

                    {/* Amenities */}
                    <div>
                        <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Amenities</h3>
                        <div className="space-y-2 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                            {availableAmenities.map((amenity) => (
                                <label key={amenity} className="flex items-center gap-2 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={amenities.includes(amenity)}
                                        onChange={() => handleAmenityChange(amenity)}
                                        className="rounded border-border text-primary focus:ring-primary w-4 h-4"
                                    />
                                    <span className="text-sm group-hover:text-primary transition-colors">{amenity}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <Button onClick={applyFilters} className="w-full font-bold shadow-md hover:shadow-lg transition-all" size="lg">
                        Apply Filters
                    </Button>
                </div>
            </div>
        </aside>
    );
}
