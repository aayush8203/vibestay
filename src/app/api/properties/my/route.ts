import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import { Property } from '@/models/Property';

export async function GET() {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.id) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();

        // In a fully unified system with property owner references directly mapped to user IDs:
        // const properties = await Property.find({ owner: session.user.id }).lean();

        // As a fallback to current DB schema mapping, matching by session user name or custom criteria
        const properties = await Property.find({ "owner.name": session.user.name }).lean();

        return NextResponse.json({ properties }, { status: 200 });

    } catch (error: unknown) {
        console.error('Error fetching my properties:', error);
        return NextResponse.json({ message: 'Failed to fetch properties.' }, { status: 500 });
    }
}
