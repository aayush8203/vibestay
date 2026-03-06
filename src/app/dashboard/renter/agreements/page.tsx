import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import dbConnect from "@/lib/mongodb";
import { Booking } from "@/models/Booking";
import { Agreement, IAgreement } from "@/models/Agreement";
import { IProperty } from "@/models/Property";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export const dynamic = 'force-dynamic';

export default async function RenterAgreementsPage() {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        redirect("/login");
    }

    if (session.user.role !== 'renter' && session.user.role !== 'admin') {
        redirect("/dashboard/owner");
    }

    await dbConnect();

    // 1. Fetch renter's bookings and their properties
    const userBookings = await Booking.find({ renter: session.user.id })
        .populate('property')
        .lean();

    const bookingIds = userBookings.map(b => b._id);

    // 2. Fetch all agreements tied to those bookings
    const agreements = await Agreement.find({ booking: { $in: bookingIds } })
        .populate({
            path: 'booking',
            populate: {
                path: 'property',
                model: 'Property'
            }
        })
        .sort({ createdAt: -1 })
        .lean() as unknown as (IAgreement & { booking: { property: IProperty, startDate: Date, endDate: Date } })[];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Your Rent Agreements</h1>
                <p className="text-muted-foreground mt-2">Manage and download your digital rent agreements.</p>
            </div>

            {agreements.length === 0 ? (
                <div className="text-center py-16 bg-muted/20 border border-dashed rounded-xl">
                    <h3 className="text-lg font-semibold mb-2">No agreements found</h3>
                    <p className="text-muted-foreground mb-6">Start a booking to securely generate a digital rent agreement!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {agreements.map((agreement) => (
                        <Card key={agreement._id as unknown as string}>
                            <CardHeader className="border-b bg-muted/30">
                                <div className="flex items-start justify-between">
                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                                            <FileText className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <CardTitle className="mb-1 text-lg">{agreement.booking?.property?.title || 'Unknown Property'}</CardTitle>
                                            <CardDescription>Generated on {new Date(agreement.createdAt).toLocaleDateString()}</CardDescription>
                                        </div>
                                    </div>
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold uppercase tracking-wider
                                        ${agreement.status === 'completed' ? 'bg-green-100 text-green-700' : ''}
                                        ${agreement.status === 'draft' ? 'bg-amber-100 text-amber-700' : ''}
                                        ${agreement.status === 'signed_by_renter' || agreement.status === 'signed_by_owner' ? 'bg-blue-100 text-blue-700' : ''}
                                        ${agreement.status === 'sent' ? 'bg-indigo-100 text-indigo-700' : ''}
                                    `}>
                                        {agreement.status.replace(/_/g, ' ')}
                                    </span>
                                </div>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="space-y-4 text-sm">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <span className="text-muted-foreground block mb-1">Contract Start</span>
                                            <span className="font-semibold">{new Date(agreement.booking.startDate).toLocaleDateString()}</span>
                                        </div>
                                        <div>
                                            <span className="text-muted-foreground block mb-1">Contract End</span>
                                            <span className="font-semibold">{new Date(agreement.booking.endDate).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                    <div className="pt-4 flex items-center justify-between border-t gap-4">
                                        <p className="text-muted-foreground text-xs italic">
                                            {agreement.status === 'draft' ? "Pending owner review & deposit clearance." : "Digitally signed and fully verified."}
                                        </p>
                                        <Button variant="default" size="sm" className="shrink-0" disabled={agreement.status === 'draft'}>
                                            <Download className="w-4 h-4 mr-2" /> Download PDF
                                        </Button>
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
