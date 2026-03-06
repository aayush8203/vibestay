import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { Property } from '@/models/Property';

export async function GET(request: Request) {
    try {
        await dbConnect();

        // Parse search params for basic filtering
        const { searchParams } = new URL(request.url);
        const city = searchParams.get('city');
        const type = searchParams.get('type');

        const query: Record<string, unknown> = {};
        if (city) query['location.city'] = { $regex: city, $options: 'i' };
        if (type) query.type = type;

        const properties = await Property.find(query).populate('owner', 'name image email').sort({ createdAt: -1 });
        return NextResponse.json(properties);
    } catch (error) {
        console.error('Error fetching properties:', error);
        return NextResponse.json(
            { message: 'Failed to fetch properties' },
            { status: 500 }
        );
    }
}

import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';

export async function POST(request: Request) {
    try {
        await dbConnect();

        // ensure user is authenticated and is owner/admin
        const session = await getServerSession(authOptions);
        if (!session || !['owner', 'admin'].includes(session.user.role || '')) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();

        const newProperty = await Property.create(body);
        return NextResponse.json(newProperty, { status: 201 });
    } catch (error) {
        console.error('Error creating property:', error);
        return NextResponse.json(
            { message: 'Failed to create property' },
            { status: 500 }
        );
    }
}
