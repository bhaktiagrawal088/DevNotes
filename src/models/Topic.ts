import mongoose, { Schema, Document, Model } from 'mongoose';
import { Topic as ITopic } from '@/types';

export interface ITopicDocument extends Omit<ITopic, 'id'>, Document {
  id: string;
}

const TopicSchema = new Schema<ITopicDocument>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    icon: { type: String, default: 'Folder' },
    description: { type: String, default: '' },
    category: { type: String, default: 'General' },
    color: { type: String },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_, ret: Record<string, any>) => {
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

export const TopicModel: Model<ITopicDocument> =
  mongoose.models.Topic || mongoose.model<ITopicDocument>('Topic', TopicSchema);
