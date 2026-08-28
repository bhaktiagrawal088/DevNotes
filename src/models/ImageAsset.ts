import mongoose, { Schema, Document, Model } from 'mongoose';
import { ImageAsset as IImageAsset } from '@/types';

export interface IImageAssetDocument extends Omit<IImageAsset, 'id'>, Document {
  id: string;
}

const ImageAssetSchema = new Schema<IImageAssetDocument>(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    url: { type: String, required: true },
    alt: { type: String, default: '' },
    category: { type: String, default: 'General' },
    uploadedAt: { type: String, required: true },
  },
  {
    timestamps: false,
    toJSON: {
      transform: (_, ret: Record<string, any>) => {
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

export const ImageAssetModel: Model<IImageAssetDocument> =
  mongoose.models.ImageAsset || mongoose.model<IImageAssetDocument>('ImageAsset', ImageAssetSchema);
