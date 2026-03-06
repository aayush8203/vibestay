'use client';

import { useState } from 'react';
import Image, { ImageProps } from 'next/image';

interface SafeImageProps extends Omit<ImageProps, 'src'> {
    src: string | undefined | null;
    fallbackSrc?: string;
}

const DEFAULT_FALLBACK = "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop";

export function SafeImage({ src, fallbackSrc = DEFAULT_FALLBACK, alt, ...props }: SafeImageProps) {
    const [imgSrc, setImgSrc] = useState<string>(src || fallbackSrc);

    // If the parent updates src, reset state
    // but typically safe to just rely on initial prop for static lists

    return (
        <Image
            {...props}
            src={imgSrc}
            alt={alt || "Property Image"}
            onError={() => {
                // If it fails to load, swap to fallback
                if (imgSrc !== fallbackSrc) {
                    setImgSrc(fallbackSrc);
                }
            }}
        />
    );
}
