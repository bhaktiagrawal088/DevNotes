import mongoose, { Schema, Document, Model } from 'mongoose';
import { InterviewQuestion as IInterviewQuestion } from '@/types';

export interface IQuestionDocument extends Omit<IInterviewQuestion, 'id'>, Document {
  id: string;
}

const QuestionSchema = new Schema<IQuestionDocument>(
  {
    id: { type: String, required: true, unique: true },
    question: { type: String, required: true },
    topicSlug: { type: String, required: true, index: true },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
    answer: { type: String, default: '' },
    explanation: { type: String, default: '' },
    codeExample: { type: String, default: '' },
    tags: [{ type: String }],
    status: { type: String, enum: ['published', 'draft'], default: 'published' },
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

export const QuestionModel: Model<IQuestionDocument> =
  mongoose.models.Question || mongoose.model<IQuestionDocument>('Question', QuestionSchema);
