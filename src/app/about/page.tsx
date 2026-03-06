import { Button } from '@/components/ui/button';
import { ShieldCheck, Users, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
    title: 'About Us | VibeStay',
    description: 'Learn about VibeStay\'s mission to revolutionize property rentals.',
};

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-[calc(100vh-3.5rem)]">
            {/* Hero Section */}
            <section className="w-full bg-blue-600 dark:bg-blue-900 py-20 md:py-32 text-white">
                <div className="container mx-auto px-4 text-center max-w-3xl">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                        Redefining Smart Accommodation in India
                    </h1>
                    <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                        VibeStay is on a mission to organize the highly fragmented out-of-home accommodation sector by providing verified, tech-enabled, and hassle-free living spaces.
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="w-full py-16 md:py-24 bg-background">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
                            <p className="text-muted-foreground text-lg mb-6">
                                To create a world where finding a safe, comfortable, and affordable place to live is as easy as booking a movie ticket. We believe every renter deserves a space that feels like home, allowing them to focus on what truly matters: their education and personal growth.
                            </p>
                            <h2 className="text-3xl font-bold mb-4">The Problem We Solve</h2>
                            <p className="text-muted-foreground text-lg mb-6">
                                Renters often face fake listings, arbitrary brokerage fees, unhygienic living conditions, and lack of standard agreements. VibeStay eliminates these pain points through rigorous verification and our end-to-end digital booking process.
                            </p>
                        </div>
                        <div className="bg-secondary/50 p-8 rounded-3xl">
                            <div className="space-y-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
                                        <ShieldCheck className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">100% Verified</h3>
                                        <p className="text-muted-foreground">Every property on our platform is physically verified by our team for safety, amenities, and exact location.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center shrink-0">
                                        <Users className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">Community First</h3>
                                        <p className="text-muted-foreground">We focus on creating spaces where renters can network, collaborate, and build lifelong friendships.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center shrink-0">
                                        <TrendingUp className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">Tech Enabled</h3>
                                        <p className="text-muted-foreground">From 360° virtual tours to digital rent agreements and automated rent payments, we handle the tech.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team / CTA */}
            <section className="w-full py-16 bg-muted text-center mt-auto">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-4">Join the VibeStay Journey</h2>
                    <p className="text-muted-foreground mb-8 text-lg max-w-2xl mx-auto">
                        Whether you&apos;re a renter looking for a place or an owner wanting to list your property, we&apos;ve got you covered.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/listings">
                            <Button size="lg" className="rounded-xl font-bold px-8">Find a Place</Button>
                        </Link>
                        <Link href="/register?role=owner">
                            <Button variant="outline" size="lg" className="rounded-xl font-bold px-8">List Property</Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
