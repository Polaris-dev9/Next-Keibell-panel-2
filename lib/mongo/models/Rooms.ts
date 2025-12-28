import mongoose from 'mongoose';

import toJSON from './plugins/toJSON';

const roomSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Properties',
      required: true,
    },
    benefits: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'RoomBenefits',
      required: false,
    },
    status: {
      type: String,
      enum: [
        'CLEANED',
        'NEEDS_CLEANING',
        'Dirty',
        'Clean',
        'Inspected',
        'OutOfService',
        'OutOfOrder',
      ],
      default: 'CLEANED',
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'RoomCategories',
      required: false,
    },
    bedCount: {
      type: Number,
      default: null,
    },
    floor: {
      type: Number,
      defualt: null,
    },
    lockerId: {
      type: String,
      required: false,
    },
    mewsId: {
      type: String,
      required: false,
      private: true,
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

roomSchema.plugin(toJSON);
export const Rooms =
  mongoose.models.Rooms || mongoose.model('Rooms', roomSchema);
