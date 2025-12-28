import moment from 'moment';
import mongoose from 'mongoose';

import pusher from '@/lib/pusher/pusher-server';

import toJSON from './plugins/toJSON';

const conversationSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customers',
      required: false,
    },
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employees',
      required: false,
    },
    unreadMessagesByEmployee: {
      type: Number,
      default: 0,
    },
    unreadMessagesByCustomer: {
      type: Number,
      default: 0,
    },
    lastMessage: {
      type: String,
      default: '',
    },
    lastMessageFromApp: {
      type: String,
      default: '',
    },
    lastMessageDate: {
      type: Number,
      default: moment().unix(),
    },
    lastMessageChannel: {
      type: String,
      default: 'keibell-app',
      enum: ['chat', 'email', 'whatsapp', 'sms', 'keibell-app'],
    },
    ticketStatus: {
      type: String,
      enum: ['open', 'closed', 'pending'],
    },
    channels: {
      type: Array,
      default: ['keibell-app'],
    },

    _createdAt: {
      type: Number,
    },
    _updatedAt: {
      type: Number,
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

conversationSchema.plugin(toJSON);

// H O O K S
conversationSchema.pre(/^find/, function (next) {
  (this as mongoose.Query<any, any>).sort({_updatedAt: -1});
  next();
});

conversationSchema.post('save', async function (doc, next) {
  try {
    await pusher.trigger('private-conversations', 'fetch-conversations', {});
  } catch (error) {
    console.log(error);
  }
  next();
});

export const Conversations =
  mongoose.models.Conversations ||
  mongoose.model('Conversations', conversationSchema);
