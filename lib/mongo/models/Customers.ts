import mongoose from 'mongoose';

import toJSON from './plugins/toJSON';

const customerSchema = new mongoose.Schema(
  {
    avatar: {
      type: String,
    },
    onboarded: {
      type: Boolean,
      default: false,
    },
    uid: {
      type: String,
      required: false,
    },
    email: {
      type: String,
    },
    languageCode: {
      type: String,
      default: 'en',
    },
    firstName: {
      type: String,
    },
    lastName: {
      type: String,
    },
    displayName: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
    },
    title: {
      type: String,
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
    },
    nationalityCode: {
      type: String,
    },
    birthDate: {
      type: Date,
    },
    birthPlace: {
      type: String,
    },
    mewsId: {
      type: String,
    },
    _createdAt: {
      type: Number,
      select: false,
    },
    _updatedAt: {
      type: Number,
      select: false,
    },
    //TODO: add document logic
  },
  {
    timestamps: {
      currentTime: () => Math.floor(Date.now() / 1000),
      createdAt: '_createdAt',
      updatedAt: '_updatedAt',
    },
    toJSON: {virtuals: true},
    toObject: {virtuals: true},
  },
);

customerSchema.plugin(toJSON);
export const Customers =
  mongoose.models.Customers || mongoose.model('Customers', customerSchema);
