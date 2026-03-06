'use client';

import { useMemo } from 'react';
import { GoogleMap, useLoadScript, Marker } from '@react-google-maps/api';
import { Skeleton } from '@/components/ui/skeleton';

interface PropertyMapProps {
    lat?: number;
    lng?: number;
    address?: string;
}

const mapContainerStyle = {
    width: '100%',
    height: '100%',
    borderRadius: '0.75rem',
};

export default function PropertyMap({ lat, lng, address }: PropertyMapProps) {
    const { isLoaded, loadError } = useLoadScript({
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
    });

    const center = useMemo(() => {
        if (lat && lng) {
            return { lat, lng };
        }
        // Fallback generic location (Geographic center of India roughly) if no coords
        return { lat: 20.5937, lng: 78.9629 };
    }, [lat, lng]);

    const options = useMemo(() => ({
        disableDefaultUI: false,
        clickableIcons: false,
        scrollwheel: false,
        styles: [
            {
                featureType: 'water',
                elementType: 'geometry',
                stylers: [{ color: '#e9e9e9' }, { lightness: 17 }],
            },
            {
                featureType: 'landscape',
                elementType: 'geometry',
                stylers: [{ color: '#f5f5f5' }, { lightness: 20 }],
            },
            {
                featureType: 'road.highway',
                elementType: 'geometry.fill',
                stylers: [{ color: '#ffffff' }, { lightness: 17 }],
            },
            {
                featureType: 'road.highway',
                elementType: 'geometry.stroke',
                stylers: [{ color: '#ffffff' }, { lightness: 29 }, { weight: 0.2 }],
            },
            {
                featureType: 'road.arterial',
                elementType: 'geometry',
                stylers: [{ color: '#ffffff' }, { lightness: 18 }],
            },
            {
                featureType: 'road.local',
                elementType: 'geometry',
                stylers: [{ color: '#ffffff' }, { lightness: 16 }],
            },
            {
                featureType: 'poi',
                elementType: 'geometry',
                stylers: [{ color: '#f5f5f5' }, { lightness: 21 }],
            },
            {
                featureType: 'poi.park',
                elementType: 'geometry',
                stylers: [{ color: '#dedede' }, { lightness: 21 }],
            },
            {
                elementType: 'labels.text.stroke',
                stylers: [{ visibility: 'on' }, { color: '#ffffff' }, { lightness: 16 }],
            },
            {
                elementType: 'labels.text.fill',
                stylers: [{ saturation: 36 }, { color: '#333333' }, { lightness: 40 }],
            },
            {
                elementType: 'labels.icon',
                stylers: [{ visibility: 'off' }],
            },
        ],
    }), []);

    if (loadError) {
        return (
            <div className="w-full h-full min-h-[250px] flex flex-col items-center justify-center bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/30 text-red-500">
                <span className="text-2xl mb-2">🗺️</span>
                <p className="text-sm font-medium">Failed to load Google Maps</p>
                <p className="text-xs text-red-400 mt-1 max-w-[200px] text-center">Please check your API key or network connection.</p>
            </div>
        );
    }

    // Default Fallback UI if Coordinates are explicitly completely missing and we shouldn't show the map at all
    if (!lat || !lng) {
        return (
            <div className="w-full h-full min-h-[250px] flex flex-col items-center justify-center bg-muted/30 rounded-xl border border-dashed border-border p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
                    <span className="text-xl">📍</span>
                </div>
                <h4 className="font-semibold text-foreground">Exact Map Location Unavailable</h4>
                <p className="text-sm text-muted-foreground mt-1">{address ? `Located near: ${address}` : 'Realtime coordinate tracking disabled.'}</p>
            </div>
        );
    }

    if (!isLoaded) {
        return <Skeleton className="w-full h-full min-h-[250px] rounded-xl" />;
    }

    // If coordinates exist, render the Map
    return (
        <div className="w-full h-full min-h-[250px] rounded-xl overflow-hidden shadow-sm border border-border">
            <GoogleMap
                mapContainerStyle={mapContainerStyle}
                zoom={14}
                center={center}
                options={options}
            >
                {/* Marker indicating exact property location */}
                <Marker
                    position={center}
                    animation={typeof window !== 'undefined' ? window.google.maps.Animation.DROP : undefined}
                />
            </GoogleMap>
        </div>
    );
}
