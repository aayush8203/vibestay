import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import { Booking } from '@/models/Booking';
import { Agreement } from '@/models/Agreement';

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.id) {
            return NextResponse.json({ message: 'Unauthorized. You must be logged in to book.' }, { status: 401 });
        }

        const body = await req.json();
        const { propertyId, startDate, endDate, totalPrice } = body;

        if (!propertyId || !startDate || !endDate || !totalPrice) {
            return NextResponse.json({ message: 'Missing required booking fields.' }, { status: 400 });
        }

        await dbConnect();

        // 1. Create the Booking Document
        const newBooking = await Booking.create({
            property: propertyId,
            renter: session.user.id,
            startDate: new Date(startDate),
            endDate: new Date(endDate),
            totalPrice,
            status: 'pending'
        });

        // 2. Automatically generate the corresponding Digital Agreement in Draft state
        const newAgreement = await Agreement.create({
            booking: newBooking._id,
            status: 'draft',
            metadata: {
                paymentStatus: 'pending_deposit',
                termsAccepted: true
            }
        });

        return NextResponse.json(
            {
                message: 'Booking request and draft agreement created successfully.',
                booking: newBooking,
                agreement: newAgreement
            },
            { status: 201 }
        );

    } catch (error: unknown) {
        console.error('Error creating booking:', error);
        return NextResponse.json({ message: 'Failed to process your booking.' }, { status: 500 });
    }
}
