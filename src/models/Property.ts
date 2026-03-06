import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProperty extends Document {
    title: string;
    description: string;
    price: number;
    location: {
        address: string;
        city: string;
        state: string;
        zipCode: string;
        coordinates?: {
            lat: number;
            lng: number;
        };
    };
    amenities: string[];
    images: string[];
    virtualTourUrl?: string; // 360 panorama image URL
    owner: mongoose.Types.ObjectId;
    status: 'available' | 'rented' | 'maintenance';
    type: 'pg' | 'apartment' | 'hostel';
    roomType: 'single' | 'double' | 'shared';
    genderPreference: 'any' | 'male' | 'female';
    createdAt: Date;
    updatedAt: Date;
}

const PropertySchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        price: { type: Number, required: true },
        location: {
            address: { type: String, required: true },
            city: { type: String, required: true },
            state: { type: String, required: true },
            zipCode: { type: String, required: true },
            coordinates: {
                lat: Number,
                lng: Number,
            },
        },
        amenities: [{ type: String }],
        images: [{ type: String }],
        virtualTourUrl: { type: String },
        owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        status: {
            type: String,
            enum: ['available', 'rented', 'maintenance'],
            default: 'available',
        },
        type: { type: String, enum: ['pg', 'apartment', 'hostel'], required: true },
        roomType: { type: String, enum: ['single', 'double', 'shared'], required: true },
        genderPreference: { type: String, enum: ['any', 'male', 'female'], default: 'any' },
    },
    {
        timestamps: true,
    }
);

export const Property: Model<IProperty> =
    mongoose.models.Property || mongoose.model<IProperty>('Property', PropertySchema);
