import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import dbConnect from "@/lib/mongodb";
import { Property, IProperty } from "@/models/Property";
import { Booking, IBooking } from "@/models/Booking";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Users, DollarSign, List } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function OwnerDashboardPage() {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        redirect("/login");
    }

    if (session.user.role !== 'owner' && session.user.role !== 'admin') {
        redirect("/unauthorized"); // or to renter dashboard
    }

    await dbConnect();

    // 1. Fetch properties owned by this user
    // Since we don't have an ownerId in Property schema explicitly yet, we can match by owner.name for now, or just fetch all if admin for testing.
    // Ideally the Property model should have owner: { type: Schema.Types.ObjectId, ref: 'User' }
    // As a workaround, we'll fetch properties where owner.name matches session user name
    const properties = await Property.find({ "owner.name": session.user.name }).lean() as IProperty[];
    const propertyIds = properties.map(p => p._id);

    // 2. Fetch bookings for these properties
    const bookingsRaw = await Booking.find({ property: { $in: propertyIds } })
        .populate('renter', 'name email')
        .populate('property', 'title')
        .sort({ createdAt: -1 })
        .lean();
    const bookings = bookingsRaw as unknown as (IBooking & { renter: { name: string, email: string }, property: { title: string } })[];

    const activeBookings = bookings.filter(b => b.status === 'approved' || b.status === 'completed');
    const pendingBookings = bookings.filter(b => b.status === 'pending');

    // Calculate total revenue from approved/completed bookings
    const totalRevenue = activeBookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Owner Overview</h1>
                <p className="text-muted-foreground mt-2">Manage your properties and review incoming booking requests.</p>
            </div>

            {/* Metrics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₹{totalRevenue.toLocaleString('en-IN')}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Properties</CardTitle>
                        <Home className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{properties.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Stays</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{activeBookings.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
                        <List className="h-4 w-4 text-amber-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{pendingBookings.length}</div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Bookings Table */}
            <h2 className="text-2xl font-bold mt-10 mb-4">Recent Booking Requests</h2>

            <Card>
                {bookings.length === 0 ? (
                    <div className="p-8 text-center text-muted-foreground">
                        No bookings found for your properties yet.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b">
                                <tr>
                                    <th className="px-6 py-3">Property</th>
                                    <th className="px-6 py-3">Renter</th>
                                    <th className="px-6 py-3">Dates</th>
                                    <th className="px-6 py-3">Total</th>
                                    <th className="px-6 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.map((booking) => (
                                    <tr key={booking._id as unknown as string} className="bg-background border-b hover:bg-muted/50 transition-colors">
                                        <td className="px-6 py-4 font-medium">{booking.property?.title}</td>
                                        <td className="px-6 py-4">
                                            {booking.renter?.name} <br />
                                            <span className="text-xs text-muted-foreground">{booking.renter?.email}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {new Date(booking.startDate).toLocaleDateString()} - <br />
                                            {new Date(booking.endDate).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 font-semibold">₹{booking.totalPrice.toLocaleString('en-IN')}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold
                                                ${booking.status === 'approved' ? 'bg-green-100 text-green-700' : ''}
                                                ${booking.status === 'pending' ? 'bg-amber-100 text-amber-700' : ''}
                                                ${booking.status === 'rejected' ? 'bg-red-100 text-red-700' : ''}
                                                ${booking.status === 'completed' ? 'bg-blue-100 text-blue-700' : ''}
                                            `}>
                                                {booking.status.toUpperCase()}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>
        </div>
    );
}
