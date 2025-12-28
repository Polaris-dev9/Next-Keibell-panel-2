export enum Role {
  Customer = 'Customers',
  Agent = 'Employees',
}

interface Owner {
  email: string;
  displayName: string;
  id: string;
  avatar?: string;
}

export interface MessagesResponse {
  id: string;
  text: string;
  _owner: Owner;
  role: Role;
  conversation: string;
  channel: string;
  emailSubject?: string;
  emailStatus?: string;
  _createdAt: number;
  _updatedAt: number;
}

export interface Message {
  id: string;
  owner: Owner | undefined;
  role: Role;
  conversationId: string;
  channel: string;
  subject?: string;
  emailStatus?: string;
  createdAt: string;
  message: string;
  avatar: string;
  sending?: boolean;
}
