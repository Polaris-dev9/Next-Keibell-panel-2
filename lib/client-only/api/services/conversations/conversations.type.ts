export enum Channel {
  Email = 'email',
  Whatsapp = 'whatsapp',
  Sms = 'sms',
  App = 'keibell-app',
}

interface Customer {
  email: string;
  displayName: string;
  avatar?: string;
  phone?: string;
  id: string;
}

export interface ConversationsResponse {
  customer: Customer;
  unreadMessagesByEmployee: number;
  unreadMessagesByCustomer: number;
  lastMessage: string;
  lastMessageFromApp: string;
  lastMessageDate: number;
  lastMessageChannel: Channel;
  channels: Channel[];
  _createdAt: number;
  _updatedAt: number;
  id: string;
}

export interface Conversation {
  id: string;
  userName: string;
  userEmail?: string;
  lastMessage: string;
  channel: Channel;
  avatarUrl: string;
  updatedAt: string;
  unreadMessages: number;
  channels: Channel[];
  userPhone?: string;
}
