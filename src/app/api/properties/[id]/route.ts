import { NextResponse, NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { Property } from '@/models/Property';

export async function GET(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    const { id } = await context.params;
    try {
        await dbConnect();
        const property = await Property.findById(id).populate('owner', 'name image email');

        if (!property) {
            return NextResponse.json(
                { message: 'Property not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(property);
    } catch (error) {
        console.error('Error fetching property:', error);
        return NextResponse.json(
            { message: 'Failed to fetch property details' },
            { status: 500 }
        );
    }
}
