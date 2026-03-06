import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, ShieldCheck, Star, Users, Briefcase, FileText, ArrowRight, Search } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { SafeImage } from '@/components/SafeImage';
import HeroSearch from '@/components/HeroSearch';
import dbConnect from '@/lib/mongodb';
import { Property, IProperty } from '@/models/Property';

export const dynamic = 'force-dynamic';

async function getFeaturedProperties() {
  try {
    await dbConnect();
    const properties = await Property.find({}).sort({ createdAt: -1 }).limit(3).lean();
    // Convert ObjectIds to strings for Client boundary
    return properties.map((p: any) => ({
      ...p,
      _id: p._id.toString(),
      owner: p.owner.toString(),
      createdAt: p.createdAt?.toISOString(),
      updatedAt: p.updatedAt?.toISOString()
    }));
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function HomePage() {
  const featuredProperties = await getFeaturedProperties();

  return (
    <div className="flex flex-col min-h-screen">

      {/* 
        ========================================
        1. PREMIUM HERO SECTION (Glassmorphic) 
        ======================================== 
      */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
        {/* Background Gradients & Blobs */}
        <div className="absolute inset-0 bg-background mix-blend-multiply" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50 dark:opacity-30" />
        <div className="absolute top-1/2 -right-24 w-[30rem] h-[30rem] bg-secondary/20 rounded-full blur-3xl opacity-50 dark:opacity-30" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-t from-background to-transparent z-0" />

        <div className="container relative z-10 mx-auto px-4 text-center max-w-5xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8 border border-primary/20 shadow-sm animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Trusted by 10,000+ Renters & Professionals
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-foreground leading-[1.1] animate-fade-in-up animation-delay-150">
            Stay Smart. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Live Better.</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto font-medium animate-fade-in-up animation-delay-300">
            Discover premium, verified accommodations with transparent pricing. Zero broker fees. 100% digital booking.
          </p>

          {/* Glassmorphic Search Bar */}
          <HeroSearch />          {/* Quick Stats below search */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm text-muted-foreground animate-fade-in-up animation-delay-600">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-green-500" /> 100% Verified properties</span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-border"></span>
            <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-yellow-500" /> 4.8/5 Average Rating</span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-border"></span>
            <span className="flex items-center gap-1.5"><FileText className="w-4 h-4 text-blue-500" /> Instant Digital Agreements</span>
          </div>
        </div>
      </section>

      {/* 
        ========================================
        2. HOW IT WORKS SECTION
        ======================================== 
      */}
      <section className="w-full py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">Simple Process</h2>
            <h3 className="text-3xl md:text-4xl font-bold">Move in 3 Easy Steps</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-[45px] left-[15%] right-[15%] h-[2px] bg-border border-dashed border-2 z-0"></div>

            {[
              { icon: Search, title: 'Discover', desc: 'Browse hundreds of verified properties with 360° virtual tours.', color: 'text-blue-500', bg: 'bg-blue-500/10' },
              { icon: ShieldCheck, title: 'Book Securely', desc: 'Pay a token deposit online and digitally sign your rent agreement.', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
              { icon: Briefcase, title: 'Move In', desc: 'Pack your bags and move into your new premium living space.', color: 'text-purple-500', bg: 'bg-purple-500/10' }
            ].map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                <div className={`w-24 h-24 rounded-2xl ${step.bg} text-foreground flex items-center justify-center mb-6 shadow-sm rotate-3 hover:rotate-0 transition-transform duration-300`}>
                  <step.icon className={`w-10 h-10 ${step.color}`} />
                </div>
                <div className="bg-background px-4 py-1 rounded-full border border-border text-sm font-bold text-muted-foreground shadow-sm -mt-10 mb-6 group-hover:bg-primary transition-colors">
                  Step {idx + 1}
                </div>
                <h4 className="text-xl font-bold mb-3">{step.title}</h4>
                <p className="text-muted-foreground max-w-[250px] mx-auto">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 
        ========================================
        3. FEATURED PREMIUM LISTINGS
        ======================================== 
      */}
      <section className="w-full py-24 bg-background">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">Curated Spaces</h2>
              <h3 className="text-3xl md:text-4xl font-bold">Featured Premium Stays</h3>
            </div>
            <Link href="/listings">
              <Button variant="outline" className="group rounded-full border-muted-foreground/30 hover:bg-foreground hover:text-background transition-all">
                View All Properties <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.slice(0, 3).map((property: IProperty) => (
              <Link href={`/property/${property._id}`} key={property._id as unknown as string}>
                <Card className="group border-border/50 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 bg-card overflow-hidden rounded-2xl h-full flex flex-col">
                  <div className="relative h-64 overflow-hidden shrink-0">
                    <SafeImage
                      src={property.images?.[0]}
                      alt={property.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 bg-background/90 backdrop-blur text-foreground px-3 py-1 rounded-full text-xs font-bold shadow-sm uppercase tracking-wider">
                      {property.type}
                    </div>
                  </div>
                  <CardContent className="p-6 flex flex-col flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors line-clamp-1">{property.title}</h4>
                        <p className="text-sm text-muted-foreground flex items-center"><MapPin className="w-3.5 h-3.5 mr-1" /> {property.location.city}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="block font-extrabold text-xl text-foreground">₹{property.price.toLocaleString('en-IN')}</span>
                        <span className="text-xs text-muted-foreground">/ month</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground border-t border-border/50 pt-4 mt-auto">
                      <span className="flex items-center gap-1.5 capitalize"><Users className="w-4 h-4" /> {property.genderPreference}</span>
                      <span className="w-1 h-1 rounded-full bg-border"></span>
                      <span className="flex items-center gap-1.5 capitalize">{property.roomType} Room</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 
        ========================================
        4. TRUST & TESTIMONIALS SECTION
        ======================================== 
      */}
      <section className="w-full py-24 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Loved by Renters & Owners</h2>
            <p className="text-muted-foreground text-lg">Don&apos;t just take our word for it.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Review 1 */}
            <Card className="bg-background border-none shadow-lg p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-500"></div>
              <div className="flex gap-1 text-yellow-500 mb-6">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-lg md:text-xl font-medium leading-relaxed mb-8 italic">
                &quot;VibeStay made relocating to a new city completely stress-free. The 360 virtual tour was exactly what the room looked like in person. Rent agreement was signed digitally in 5 minutes!&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-muted overflow-hidden relative">
                  <Image fill sizes="56px" className="object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop" alt="User" />
                </div>
                <div>
                  <h5 className="font-bold text-foreground">Sneha Patil</h5>
                  <p className="text-sm text-muted-foreground">Software Engineer, Bangalore</p>
                </div>
              </div>
            </Card>

            {/* Review 2 */}
            <Card className="bg-background border-none shadow-lg p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-500"></div>
              <div className="flex gap-1 text-yellow-500 mb-6">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-lg md:text-xl font-medium leading-relaxed mb-8 italic">
                &quot;As a property owner, managing renter applications was a headache. VibeStay brings me verified renters and handles all the agreement paperwork automatically. Highly recommend.&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-muted overflow-hidden relative">
                  <Image fill sizes="56px" className="object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" alt="Owner" />
                </div>
                <div>
                  <h5 className="font-bold text-foreground">Ankur Desai</h5>
                  <p className="text-sm text-muted-foreground">PG Owner, Mumbai</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* 
        ========================================
        5. FINAL PREMIUM CTA
        ======================================== 
      */}
      <section className="w-full py-24 bg-gradient-to-br from-primary via-primary to-blue-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555636222-cae831e670b3?q=80&w=2077&auto=format&fit=crop')] opacity-10 mix-blend-overlay bg-cover bg-center"></div>
        <div className="container mx-auto px-4 text-center relative z-10 max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Elevate Your Living Experience.</h2>
          <p className="text-xl text-blue-100 mb-10 font-medium">
            Join thousands of users who have already found their perfect, hassle-free accommodation with VibeStay.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/listings">
              <Button size="lg" className="h-14 px-8 rounded-full bg-white text-primary hover:bg-neutral-100 font-bold text-lg w-full sm:w-auto shadow-2xl hover:scale-105 transition-all">
                Find Your Perfect Stay
              </Button>
            </Link>
            <Link href="/register?role=owner">
              <Button variant="outline" size="lg" className="h-14 px-8 rounded-full border-white/30 bg-white/10 text-white hover:bg-white/20 font-bold text-lg w-full sm:w-auto backdrop-blur-sm transition-all">
                List Your Property
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
