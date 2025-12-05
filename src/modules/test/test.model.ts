import mongoose, { Schema } from 'mongoose';
import { TTest } from './test.interface';

const TestSchema = new Schema<TTest>(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

export const TestModel = mongoose.model<TTest>('Test', TestSchema);
