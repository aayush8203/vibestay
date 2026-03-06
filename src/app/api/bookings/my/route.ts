import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import { Booking } from '@/models/Booking';
import { Property } from '@/models/Property';

export async function GET() {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.id) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();

        const role = session.user.role;

        if (role === 'owner' || role === 'admin') {
            // Fetch properties for this owner
            const properties = await Property.find({ "owner.name": session.user.name }).select('_id').lean();
            const propertyIds = properties.map(p => p._id);

            // Fetch bookings linked to these properties
            const bookings = await Booking.find({ property: { $in: propertyIds } })
                .populate('renter', 'name email')
                .populate('property', 'title location.city')
                .lean();

            return NextResponse.json({ bookings }, { status: 200 });
        } else {
            // Renter bookings
            const bookings = await Booking.find({ renter: session.user.id })
                .populate('property', 'title location.city')
                .lean();

            return NextResponse.json({ bookings }, { status: 200 });
        }

    } catch (error: unknown) {
        console.error('Error fetching my bookings:', error);
        return NextResponse.json({ message: 'Failed to fetch bookings.' }, { status: 500 });
    }
}
