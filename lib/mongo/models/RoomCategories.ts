import mongoose from 'mongoose';

import toJSON from './plugins/toJSON';

const roomCategoriesSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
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

roomCategoriesSchema.plugin(toJSON);
export const RoomCategories =
  mongoose.models.RoomCategories ||
  mongoose.model('RoomCategories', roomCategoriesSchema);
