import mongoose from 'mongoose';

import toJSON from './plugins/toJSON';

const reservationSchema = new mongoose.Schema(
  {
    isActive: {
      type: Boolean,
      default: true,
    },
    startDate: {
      type: Number,
      required: true,
    },
    endDate: {
      type: Number,
      required: true,
    },
    personCounts: {
      type: Number,
      required: true,
    },
    adultCount: {
      type: Number,
    },
    childCount: {
      type: Number,
    },
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Properties',
      required: true,
    },
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Rooms',
    },

    company: {
      type: String,
      default: 'OTA',
    },
    number: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: [
        'Inquired',
        'Confirmed',
        'Started',
        'Processed',
        'Canceled',
        'Optional',
        'Requested',
      ],
      required: true,
    },
    origin: {
      type: String,
      enum: [
        'Distributor',
        'ChannelManager',
        'Commander',
        'Import',
        'Connector',
        'Navigator',
      ],
      required: true,
    },
    purpose: {
      type: String,
      enum: ['Leisure', 'Business', 'Student'],
      required: false,
    },
    channelNumber: {
      type: String,
      required: false,
    },
    channelManagerNumber: {
      type: String,
      required: false,
    },
    scheduledStartDate: {
      type: Number,
      required: true,
    },
    actualStartDate: {
      type: Number,
      required: false,
    },
    cancelledDate: {
      type: Number,
      required: false,
    },
    cancellationReason: {
      type: String,
      required: false,
    },
    _owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customers',
      required: false,
    },
    options: {
      ownerCheckedIn: {
        type: Boolean,
        default: false,
      },
      allCompanionsCheckedIn: {
        type: Boolean,
        default: false,
      },
      anyCompanionCheckedIn: {
        type: Boolean,
        default: false,
      },
      connectorCheckIn: {
        type: Boolean,
        default: false,
      },
    },
    hasPhysicalKey: {
      type: Boolean,
      default: false,
    },
    mobileKeyExpiryDate: {
      type: Number,
    },
    mewsId: {
      type: String,
      required: false,
      private: true,
    },
    customers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Customers',
      },
    ],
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

reservationSchema.plugin(toJSON);
export const Reservations =
  mongoose.models.Reservations ||
  mongoose.model('Reservations', reservationSchema);
