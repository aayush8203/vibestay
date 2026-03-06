import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IReview extends Document {
    property: mongoose.Types.ObjectId;
    user: mongoose.Types.ObjectId;
    rating: number; // 1 to 5
    comment: string;
    createdAt: Date;
    updatedAt: Date;
}

const ReviewSchema: Schema = new Schema(
    {
        property: { type: Schema.Types.ObjectId, ref: 'Property', required: true },
        user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        rating: { type: Number, required: true, min: 1, max: 5 },
        comment: { type: String, required: true },
    },
    {
        timestamps: true,
    }
);

export const Review: Model<IReview> =
    mongoose.models.Review || mongoose.model<IReview>('Review', ReviewSchema);
