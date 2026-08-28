import mongoose, { Schema, Document, Model } from 'mongoose';
import { Note as INote } from '@/types';

export interface INoteDocument extends Omit<INote, 'id'>, Document {
  id: string;
}

const AuthorSchema = new Schema(
  {
    name: { type: String, required: true },
    avatar: { type: String, required: true },
    role: { type: String, required: true },
  },
  { _id: false }
);

const NoteSchema = new Schema<INoteDocument>(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    slug: { type: String, required: true },
    topicSlug: { type: String, required: true, index: true },
    subcategorySlug: { type: String, default: 'general' },
    excerpt: { type: String, default: '' },
    content: { type: String, default: '' },
    tags: [{ type: String }],
    status: { type: String, enum: ['published', 'draft'], default: 'published' },
    readTimeMinutes: { type: Number, default: 1 },
    author: { type: AuthorSchema, required: true },
    featuredImage: { type: String, default: '' },
    isPopular: { type: Boolean, default: false },
    viewCount: { type: Number, default: 0 },
    createdAt: { type: String, required: true },
    updatedAt: { type: String, required: true },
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

NoteSchema.index({ topicSlug: 1, slug: 1 }, { unique: true });

export const NoteModel: Model<INoteDocument> =
  mongoose.models.Note || mongoose.model<INoteDocument>('Note', NoteSchema);
