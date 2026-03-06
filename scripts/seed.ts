import { MongoClient, ObjectId } from 'mongodb';
/* eslint-disable @typescript-eslint/no-explicit-any */
import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

async function seed() {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error('MONGODB_URI must be provided in .env.local');

    const client = new MongoClient(uri);

    try {
        await client.connect();
        const db = client.db('test');

        // 1. Create a dummy owner to tie properties to
        const usersCollection = db.collection('users');
        const ownerId = new ObjectId();
        await usersCollection.insertOne({
            _id: ownerId as any,
            name: "Rahul Admin",
            email: "rahul@vibestay.com",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200",
            role: "owner",
            createdAt: new Date(),
            updatedAt: new Date()
        });
        console.log('Created dummy owner account:', ownerId);

        // 2. Insert dummy properties
        const propertiesCollection = db.collection('properties');

        const properties = [
            {
                title: 'Cozy Modern PG in South Delhi',
                description: 'A cozy and modern paying guest accommodation located in the heart of South Delhi. Just a 5-minute walk from the metro station and close to Delhi University South Campus. Ideal for renters and young working professionals.',
                price: 8500,
                location: {
                    address: '123 South Campus Road, Satya Niketan',
                    city: 'Delhi',
                    state: 'Delhi',
                    zipCode: '110021'
                },
                amenities: ['High-speed WiFi', 'Air Conditioning', '3 Meals Included', 'Laundry Service'],
                images: [
                    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070',
                    'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80'
                ],
                owner: ownerId as any,
                status: 'available',
                type: 'pg',
                roomType: 'single',
                genderPreference: 'male',
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                title: 'Luxury Co-living Hostel near Campus',
                description: 'Experience premium living with our fully furnished co-living spaces designed specifically for modern students and professionals.',
                price: 12000,
                location: {
                    address: '45 Bandra West, Near Corporate Park',
                    city: 'Mumbai',
                    state: 'Maharashtra',
                    zipCode: '400050'
                },
                amenities: ['WiFi', 'AC', 'Gym', 'Library', 'Coffee Machine'],
                images: [
                    'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=2069&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80'
                ],
                owner: ownerId as any,
                status: 'available',
                type: 'hostel',
                roomType: 'shared',
                genderPreference: 'female',
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                title: 'Spacious 2BHK Shared Apartment',
                description: 'A beautifully lit 2BHK apartment perfect for sharing. Comes with a fully functional kitchen and a large balcony overlooking the city skyline.',
                price: 15000,
                location: {
                    address: 'Koramangala 4th Block',
                    city: 'Bangalore',
                    state: 'Karnataka',
                    zipCode: '560034'
                },
                amenities: ['WiFi', 'Kitchen', 'TV', 'Balcony', 'Power Backup'],
                images: [
                    'https://images.unsplash.com/photo-1502672260266-1c1e52f16496?q=80&w=1974&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80'
                ],
                owner: ownerId as any,
                status: 'available',
                type: 'apartment',
                roomType: 'double',
                genderPreference: 'any',
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ];

        const result = await propertiesCollection.insertMany(properties);
        console.log(`Successfully seeded ${result.insertedCount} custom properties.`);

    } catch (e) {
        console.error('Error seeding database', e);
    } finally {
        await client.close();
        console.log('Database connection closed.');
    }
}

seed();
