import moment from 'moment';

import {Conversation, ConversationsResponse} from './conversations.type';

export const mapConversations = (
  conversations: ConversationsResponse[],
): Conversation[] => {
  return conversations.map(mapConversation);
};

export const mapConversation = (
  conversation: ConversationsResponse,
): Conversation => {
  const conversationDate = moment.unix(conversation._updatedAt);
  const today = moment();
  const isFromToday = conversationDate
    .startOf('day')
    .isSame(today.startOf('day'));
  const updatedAt = isFromToday
    ? moment.unix(conversation._updatedAt).format('HH:mm')
    : moment.unix(conversation._updatedAt).format('DD MMM');
  return {
    id: conversation.id,
    userName: conversation.customer?.displayName || 'Anónimo',
    userEmail: conversation.customer?.email,
    lastMessage: conversation.lastMessage || '',
    channel: conversation.lastMessageChannel,
    avatarUrl: conversation.customer?.avatar || '',
    updatedAt,
    unreadMessages: conversation.unreadMessagesByEmployee,
    channels: conversation.channels,
    userPhone: conversation.customer?.phone,
  };
};
