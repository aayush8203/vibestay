import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAgreement extends Document {
    booking: mongoose.Types.ObjectId;
    pdfUrl?: string; // URL to the generated PDF document
    metadata?: Record<string, unknown>;
    status: 'draft' | 'sent' | 'signed_by_renter' | 'signed_by_owner' | 'completed';
    createdAt: Date;
    updatedAt: Date;
}

const AgreementSchema: Schema = new Schema(
    {
        booking: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
        pdfUrl: { type: String },
        metadata: { type: Schema.Types.Mixed },
        status: {
            type: String,
            enum: ['draft', 'sent', 'signed_by_renter', 'signed_by_owner', 'completed'],
            default: 'draft',
        },
    },
    {
        timestamps: true,
    }
);

export const Agreement: Model<IAgreement> =
    mongoose.models.Agreement || mongoose.model<IAgreement>('Agreement', AgreementSchema);
