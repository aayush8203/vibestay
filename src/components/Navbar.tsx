'use client';

import * as React from 'react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Button } from '@/components/ui/button';
import { useSession, signOut } from 'next-auth/react';
import { useState, useEffect } from 'react';

export function Navbar() {
    const { data: session } = useSession();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
                ? 'py-3 bg-background/80 backdrop-blur-md border-b border-border/40 shadow-sm'
                : 'py-5 bg-transparent border-transparent'
                }`}
        >
            <div className="container mx-auto flex max-w-7xl items-center justify-between px-4">
                <div className="flex items-center gap-8">
                    <Link href="/" className="flex items-center space-x-2 group">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/logo.png"
                            alt="VibeStay Logo"
                            style={{ WebkitFontSmoothing: 'antialiased' }}
                            className="h-10 w-auto object-contain transition-transform group-hover:scale-105 drop-shadow-sm"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
                        <Link
                            href="/listings"
                            className="text-foreground/80 hover:text-primary transition-colors hover:scale-105 transform inline-block"
                        >
                            Explore Stays
                        </Link>
                        <Link
                            href="/about"
                            className="text-foreground/80 hover:text-primary transition-colors hover:scale-105 transform inline-block"
                        >
                            About Us
                        </Link>
                        <Link
                            href="/register?role=owner"
                            className="text-foreground/80 hover:text-primary transition-colors hover:scale-105 transform inline-block"
                        >
                            List Your Property
                        </Link>
                    </nav>
                </div>

                <div className="flex items-center space-x-4">
                    <ThemeToggle />
                    {session ? (
                        <div className="flex items-center gap-3">
                            <Link href={`/dashboard/${(session.user as { role?: string })?.role || 'renter'}`} className="hidden sm:block text-sm font-semibold text-primary hover:underline">
                                Dashboard
                            </Link>
                            <Button
                                variant="outline"
                                size="sm"
                                className="rounded-full shadow-sm hover:shadow-md transition-all font-semibold"
                                onClick={() => signOut()}
                            >
                                Sign out
                            </Button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link href="/login">
                                <Button variant="ghost" size="sm" className="font-semibold rounded-full hover:bg-primary/10 hover:text-primary">
                                    Log in
                                </Button>
                            </Link>
                            <Link href="/register">
                                <Button size="sm" className="rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all font-semibold px-6">
                                    Sign up
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
