'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, MapPin, Home } from 'lucide-react';

export default function HeroSearch() {
    const router = useRouter();
    const [location, setLocation] = useState('');
    const [type, setType] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (location) params.append('location', location);
        if (type) params.append('type', type);
        router.push(`/listings?${params.toString()}`);
    };

    return (
        <form onSubmit={handleSearch} className="relative z-20 w-full max-w-4xl mx-auto -mt-8 px-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="bg-background/95 backdrop-blur-xl p-3 sm:p-4 rounded-3xl shadow-2xl border border-white/20 flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center bg-muted/50 rounded-2xl px-4 py-3 border border-transparent hover:border-primary/20 focus-within:border-primary/50 focus-within:bg-background transition-all">
                    <MapPin className="text-primary w-5 h-5 mr-3 shrink-0" />
                    <Input
                        placeholder="Where do you want to live?"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="border-0 bg-transparent p-0 text-base md:text-lg focus-visible:ring-0 shadow-none"
                    />
                </div>
                <div className="flex-1 flex items-center bg-muted/50 rounded-2xl px-4 py-3 border border-transparent hover:border-primary/20 focus-within:border-primary/50 focus-within:bg-background transition-all hidden md:flex">
                    <Home className="text-primary w-5 h-5 mr-3 shrink-0" />
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="w-full bg-transparent border-0 p-0 text-base md:text-lg focus:ring-0 text-foreground cursor-pointer outline-none"
                    >
                        <option value="">Any property type</option>
                        <option value="PG">Paying Guest (PG)</option>
                        <option value="Hostel">Premium Hostel</option>
                        <option value="Apartment">Full Apartment</option>
                    </select>
                </div>
                <Button size="lg" className="rounded-2xl h-14 px-8 text-lg font-bold shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 transition-all">
                    <Search className="w-5 h-5 mr-2" /> Search
                </Button>
            </div>
        </form>
    );
}
