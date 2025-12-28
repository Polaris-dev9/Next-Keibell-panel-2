import mongoose from 'mongoose';

import toJSON from './plugins/toJSON';

const checkoutSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customers',
      required: true,
    },
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Rooms',
      required: true,
    },
    reservation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Reservations',
      required: true,
    },
    status: {
      type: Boolean,
      default: false,
    },
    date: {
      type: Date,
      required: true,
    },
    _createdAt: {
      type: Number,
      select: false,
    },
    _updatedAt: {
      type: Number,
      select: false,
    },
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

checkoutSchema.plugin(toJSON);
export const Checkouts =
  mongoose.models.Checkouts || mongoose.model('Checkouts', checkoutSchema);
