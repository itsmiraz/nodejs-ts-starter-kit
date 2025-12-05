import mongoose, { Schema } from 'mongoose';
import { TUser } from './user.interface';

const UserSchema = new Schema<TUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['client', 'creator', 'admin', 'super-admin'],
      default: 'client',
    },
  },
  {
    timestamps: true,
  },
);

export const User = mongoose.model<TUser>('User', UserSchema);
