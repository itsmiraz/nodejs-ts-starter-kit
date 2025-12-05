import mongoose, { Schema } from 'mongoose';
import { TFeature, TFeatureFlag } from './featureFlag.interface';

const FeatureFlagsSchema = new Schema<TFeature>(
  {
    key: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['enabled', 'disabled', 'pending'],
      required: true,
    },
    manuallyApproved: {
      type: Boolean,
      default: false,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false },
);

const FeatureFlagSchema = new Schema<TFeatureFlag>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    featureFlags: [FeatureFlagsSchema],
  },
  {
    timestamps: true,
  },
);

export const FeatureFlagModel = mongoose.model<TFeatureFlag>(
  'FeatureFlag',
  FeatureFlagSchema,
);
