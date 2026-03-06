import Link from 'next/link';
import { Twitter, Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Footer() {
    return (
        <footer className="bg-[#0A0F1C] text-neutral-300 pt-20 pb-10 border-t border-neutral-800">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">

                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="inline-block mb-6">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="/logo.png"
                                alt="VibeStay Logo"
                                className="h-12 w-auto object-contain"
                            />
                        </Link>
                        <p className="text-neutral-400 text-sm leading-relaxed mb-6 max-w-sm">
                            The premier smart accommodation platform for renters and professionals. Experience high-trust, verified living spaces with transparent pricing and seamless digital bookings.
                        </p>
                        <div className="flex items-center space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300">
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300">
                                <Linkedin className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Explore */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Explore</h4>
                        <ul className="space-y-4 text-sm">
                            <li><Link href="/listings?type=pg" className="hover:text-blue-400 transition-colors">Premium PGs</Link></li>
                            <li><Link href="/listings?type=hostel" className="hover:text-blue-400 transition-colors">Hostels & PGs</Link></li>
                            <li><Link href="/listings?type=apartment" className="hover:text-blue-400 transition-colors">Rental Apartments</Link></li>
                            <li><Link href="/listings" className="hover:text-blue-400 transition-colors">Co-living Spaces</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Company</h4>
                        <ul className="space-y-4 text-sm">
                            <li><Link href="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
                            <li><Link href="/careers" className="hover:text-blue-400 transition-colors">Careers</Link></li>
                            <li><Link href="/blog" className="hover:text-blue-400 transition-colors">Blog</Link></li>
                            <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Support</h4>
                        <ul className="space-y-4 text-sm">
                            <li><Link href="/help" className="hover:text-blue-400 transition-colors">Help Center</Link></li>
                            <li><Link href="/faq" className="hover:text-blue-400 transition-colors">FAQs</Link></li>
                            <li><Link href="/terms" className="hover:text-blue-400 transition-colors">Terms of Service</Link></li>
                            <li><Link href="/privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Newsletter & Contact bar */}
                <div className="py-8 border-y border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 text-sm text-neutral-400">
                        <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-blue-500" />
                            <span>hello@vibestay.com</span>
                        </div>
                        <div className="hidden sm:block w-px h-4 bg-neutral-700"></div>
                        <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-blue-500" />
                            <span>+91 98765 43210</span>
                        </div>
                    </div>

                    <div className="w-full md:w-auto flex items-center gap-2 max-w-md">
                        <Input
                            type="email"
                            placeholder="Subscribe to our newsletter"
                            className="bg-white/5 border-neutral-700 text-white placeholder:text-neutral-500 h-10 focus-visible:ring-blue-500"
                        />
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white h-10 px-6">
                            Subscribe
                        </Button>
                    </div>
                </div>

                {/* Copyright */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
                    <p>© 2026 VibeStay Technologies Inc. All rights reserved.</p>
                    <div className="flex items-center gap-4">
                        <span>Built with precision. Designed for trust.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
