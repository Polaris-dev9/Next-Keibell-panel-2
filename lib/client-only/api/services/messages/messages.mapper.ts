import moment from 'moment';

import {Message, MessagesResponse, Role} from './messages.type';

export const mapMessages = (messages: MessagesResponse[]): Message[] => {
  return messages.map(mapMessage);
};

export const mapMessage = (message: MessagesResponse): Message => {
  return {
    id: message.id,
    message: message.text,
    channel: message.channel,
    owner: message._owner,
    role: message.role as Role,
    conversationId: message.conversation,
    subject: message.emailSubject,
    emailStatus: message.emailStatus,
    createdAt: moment.unix(message._createdAt).format('HH:mm'),
    avatar:
      message?._owner?.avatar || require('@/assets/images/keibell-app.png'),
  };
};
