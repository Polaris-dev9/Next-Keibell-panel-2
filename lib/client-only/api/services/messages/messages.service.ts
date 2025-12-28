import queryString from 'query-string';

import apiClient from '@/lib/client-only/api/client';

import {BaseService} from '../base.service';
import {mapMessage, mapMessages} from './messages.mapper';
import {Message, MessagesResponse} from './messages.type';

const MESSAGES_API_ENDPOINT = '/messages';

export class MessagesService implements BaseService<Message> {
  async getAll(query?: Record<string, string>): Promise<Message[]> {
    let url = MESSAGES_API_ENDPOINT;
    if (query) {
      url = `${url}?${queryString.stringify(query, {
        skipEmptyString: true,
        skipNull: true,
        arrayFormat: 'comma',
      })}`;
    }
    const response = await apiClient.get(url);
    const messages = response.data.data as MessagesResponse[];
    return mapMessages(messages);
  }

  async getById(id: string): Promise<Message> {
    const response = await apiClient.get(`${MESSAGES_API_ENDPOINT}/${id}`);
    return mapMessage(response.data.data);
  }
}

export const messagesService = new MessagesService();
