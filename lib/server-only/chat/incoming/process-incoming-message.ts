import {auth} from 'firebase-admin';

import {initFirebaseApp} from '@/lib/firebase-auth/firebase-admin-config';
import connectMongo, {Conversations, Customers, Messages} from '@/lib/mongo';
import {customerTenant} from '@/utils/firebase-tenant-ids.utils';

initFirebaseApp();
const customerAuth = auth().tenantManager().authForTenant(customerTenant);

// Check user exists, if not create user (Firebase && Mongo),
// if exists, check conversation exists, if not create conversation (Mongo),
// if exists, save message (Mongo)
export async function processIncomingMessage(
  userPhoneNumber: string,
  messageText: string,
  messageTimestamp: number,
  channel: 'whatsapp' | 'sms',
  senderName?: string,
) {
  await connectMongo();

  // Handle user creation, message saving, etc.
  let firebaseCustomer;
  try {
    firebaseCustomer = await customerAuth.getUserByPhoneNumber(userPhoneNumber);
  } catch (error) {
    firebaseCustomer = await customerAuth.createUser({
      phoneNumber: userPhoneNumber,
      displayName: senderName || undefined,
    });
  }

  let mongoCustomer = await Customers.findOne({
    uid: firebaseCustomer.uid,
  });

  if (!mongoCustomer) {
    mongoCustomer = await Customers.create({
      phone: userPhoneNumber,
      uid: firebaseCustomer.uid,
      displayName: senderName,
    });

    await customerAuth.setCustomUserClaims(firebaseCustomer.uid, {
      customerId: mongoCustomer.id,
    });
  }

  let customerConversation = await Conversations.findOne({
    customer: mongoCustomer.id,
  });

  if (!customerConversation) {
    customerConversation = await Conversations.create({
      customer: mongoCustomer.id,
      lastMessage: messageText,
      lastMessageDate: messageTimestamp,
      lastMessageChannel: channel,
      channels: [channel],
    });
  } else {
    await Conversations.findByIdAndUpdate(customerConversation.id, {
      lastMessage: messageText,
      lastMessageDate: messageTimestamp,
      lastMessageChannel: channel,
      $addToSet: {channels: channel},
    });
  }

  await Messages.create({
    text: messageText,
    conversation: customerConversation.id,
    role: 'Customers',
    _owner: mongoCustomer.id,
    channel: channel,
  });

  return {mongoCustomer, customerConversation};
}
