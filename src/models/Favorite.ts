import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IFavorite extends Document {
    user: mongoose.Types.ObjectId;
    property: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

// A user can only favorite a property once
const FavoriteSchema: Schema = new Schema(
    {
        user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        property: { type: Schema.Types.ObjectId, ref: 'Property', required: true },
    },
    {
        timestamps: true,
    }
);

FavoriteSchema.index({ user: 1, property: 1 }, { unique: true });

export const Favorite: Model<IFavorite> =
    mongoose.models.Favorite || mongoose.model<IFavorite>('Favorite', FavoriteSchema);
