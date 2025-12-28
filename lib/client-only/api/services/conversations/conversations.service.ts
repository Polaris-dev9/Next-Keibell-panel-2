import apiClient from '@/lib/client-only/api/client';

import {BaseService} from '../base.service';
import {mapConversation, mapConversations} from './conversations.mapper';
import {Conversation, ConversationsResponse} from './conversations.type';

const CONVERSATIONS_API_ENDPOINT = '/conversations';

export class ConversationsService implements BaseService<Conversation> {
  async getAll(): Promise<Conversation[]> {
    const response = await apiClient.get(CONVERSATIONS_API_ENDPOINT);
    const conversations = response.data.data as ConversationsResponse[];
    return mapConversations(conversations);
  }

  async getById(id: string): Promise<Conversation> {
    const response = await apiClient.get(`${CONVERSATIONS_API_ENDPOINT}/${id}`);
    return mapConversation(response.data.data);
  }
}

export const conversationsService = new ConversationsService();
