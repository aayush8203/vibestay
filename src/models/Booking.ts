import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IBooking extends Document {
    property: mongoose.Types.ObjectId;
    renter: mongoose.Types.ObjectId;
    startDate: Date;
    endDate: Date;
    status: 'pending' | 'approved' | 'rejected' | 'completed' | 'cancelled';
    totalPrice: number;
    razorpayOrderId?: string;
    razorpayPaymentId?: string;
    razorpaySignature?: string;
    createdAt: Date;
    updatedAt: Date;
}

const BookingSchema: Schema = new Schema(
    {
        property: { type: Schema.Types.ObjectId, ref: 'Property', required: true },
        renter: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        startDate: { type: Date, required: true },
        endDate: { type: Date, required: true },
        status: {
            type: String,
            enum: ['pending', 'approved', 'rejected', 'completed', 'cancelled'],
            default: 'pending',
        },
        totalPrice: { type: Number, required: true },
        razorpayOrderId: { type: String },
        razorpayPaymentId: { type: String },
        razorpaySignature: { type: String },
    },
    {
        timestamps: true,
    }
);

export const Booking: Model<IBooking> =
    mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);
