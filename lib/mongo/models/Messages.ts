import mongoose from 'mongoose';

import pusher from '@/lib/pusher/pusher-server';
import {
  customerTenant,
  employeeTenant,
} from '@/utils/firebase-tenant-ids.utils';

import {Conversations} from './Conversations';
import toJSON from './plugins/toJSON';

const messageSchema = new mongoose.Schema(
  {
    text: {
      type: String,
    },
    _owner: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: 'role',
      required: false,
    },
    role: {
      type: String,
      required: false,
      enum: ['Customers', 'Employees'],
    },
    conversation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Conversations',
      required: true,
    },
    channel: {
      type: String,
      default: 'keibell-app',
      enum: ['chat', 'email', 'whatsapp', 'sms', 'keibell-app'],
    },
    emailSubject: {
      type: String,
      default: '',
    },
    emailStatus: {
      type: String,
      enum: ['accepted', 'rejected'],
    },
    _createdAt: {
      type: Number,
    },
    _updatedAt: {
      type: Number,
    },
    file: {
      url: {
        type: String,
      },
      metadata: {
        name: {type: String},
        size: {type: Number},
        mimeType: {type: String},
      },
      bucketRef: {
        type: String,
      },
    },
    image: {
      url: {
        type: String,
      },
      metadata: {
        name: {type: String},
        size: {type: Number},
        mimeType: {type: String},
      },
      bucketRef: {
        type: String,
      },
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

messageSchema.plugin(toJSON);

//*H O O K S **/
messageSchema.post(/^find/, async function (docs) {
  //@ts-ignore
  const user = this.options?.user;
  const isCustomer = user?.tenantId === customerTenant;
  const isEmployee = user?.tenantId === employeeTenant;
  if (!docs.length) return;
  const conversation = await Conversations.findById(docs[0].conversation);

  if (isCustomer) {
    conversation.unreadMessagesByCustomer = 0;
  } else {
    conversation.unreadMessagesByEmployee = 0;
  }
  await conversation.save();
});

messageSchema.post('save', async function (doc) {
  const sendByCustomer = doc.role === 'Customers';
  const channel = doc.channel;

  const lastMessageFromApp = channel === 'keibell-app' ? doc.text : undefined;

  await Conversations.findByIdAndUpdate(doc.conversation, {
    lastMessage: doc.text,
    lastMessageChannel: doc.channel,
    lastMessageDate: doc._createdAt,
    ...(lastMessageFromApp !== undefined && {lastMessageFromApp}),

    $inc: {
      unreadMessagesByCustomer: sendByCustomer ? 0 : 1,
      unreadMessagesByEmployee: sendByCustomer ? 1 : 0,
    },
    $addToSet: {channels: doc.channel},
  });
  await pusher.trigger(
    `private-messages-conversation=${doc.conversation}`,
    'fetch-messages',
    {},
  );
  await pusher.trigger('private-conversations', 'fetch-conversations', {});
});

export const Messages =
  mongoose.models.Messages || mongoose.model('Messages', messageSchema);
