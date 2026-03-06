import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import dbConnect from "@/lib/mongodb";
import { Booking } from "@/models/Booking";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, MapPin, CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";
import { IProperty } from "@/models/Property";
import { IBooking } from "@/models/Booking";

export const dynamic = 'force-dynamic';

export default async function RenterDashboardPage() {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        redirect("/login");
    }

    if (session.user.role !== 'renter' && session.user.role !== 'admin') {
        redirect("/dashboard/owner");
    }

    await dbConnect();

    // Fetch bookings associated with this renter and populate the property details
    const bookings = await Booking.find({ renter: session.user.id })
        .populate('property')
        .sort({ createdAt: -1 })
        .lean() as unknown as (IBooking & { property: IProperty })[];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Welcome back, {session.user.name?.split(' ')[0]}</h1>
                <p className="text-muted-foreground mt-2">Manage your stays and digital agreements here.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Stays</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{bookings.length}</div>
                    </CardContent>
                </Card>
            </div>

            <h2 className="text-2xl font-bold mt-10 mb-4">Your Recent Bookings</h2>

            {bookings.length === 0 ? (
                <div className="text-center py-16 bg-muted/20 border border-dashed rounded-xl">
                    <h3 className="text-lg font-semibold mb-2">No active bookings found</h3>
                    <p className="text-muted-foreground mb-6">You haven&apos;t booked any properties yet.</p>
                    <Link href="/listings" className="text-sm font-medium bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">
                        Browse Properties
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {bookings.map((booking) => (
                        <Card key={booking._id as unknown as string} className="overflow-hidden">
                            <div className="bg-muted p-4 border-b flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    {booking.status === 'approved' ? (
                                        <div className="flex items-center text-green-600 dark:text-green-500 text-sm font-medium">
                                            <CheckCircle2 className="w-4 h-4 mr-1" /> Approved
                                        </div>
                                    ) : booking.status === 'pending' ? (
                                        <div className="flex items-center text-amber-600 dark:text-amber-500 text-sm font-medium">
                                            <Clock className="w-4 h-4 mr-1" /> Pending
                                        </div>
                                    ) : (
                                        <div className="text-sm font-medium capitalize text-muted-foreground">
                                            {booking.status}
                                        </div>
                                    )}
                                </div>
                                <div className="text-sm font-semibold">₹{booking.totalPrice.toLocaleString('en-IN')}</div>
                            </div>
                            <CardContent className="p-6">
                                <h3 className="font-bold text-lg mb-2">{booking.property?.title || 'Unknown Property'}</h3>
                                <div className="flex items-center text-sm text-muted-foreground mb-4">
                                    <MapPin className="w-4 h-4 mr-1" />
                                    {booking.property?.location?.city || 'Unknown Location'}
                                </div>
                                <div className="grid grid-cols-2 gap-4 text-sm bg-secondary/20 p-3 rounded-md">
                                    <div>
                                        <span className="block text-xs text-muted-foreground mb-1">Move In</span>
                                        <span className="font-medium">{new Date(booking.startDate).toLocaleDateString()}</span>
                                    </div>
                                    <div>
                                        <span className="block text-xs text-muted-foreground mb-1">Move Out</span>
                                        <span className="font-medium">{new Date(booking.endDate).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
