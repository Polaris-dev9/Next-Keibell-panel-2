import Pusher, {Channel} from 'pusher-js';
import queryString from 'query-string';

import apiClient from '@/lib/client-only/api/client';
import {BaseService} from '@/lib/client-only/api/services/base.service';
import {conversationsService} from '@/lib/client-only/api/services/conversations/conversations.service';
import {Conversation} from '@/lib/client-only/api/services/conversations/conversations.type';
import {messagesService} from '@/lib/client-only/api/services/messages/messages.service';
import {Message} from '@/lib/client-only/api/services/messages/messages.type';

import pusherClient from '.';

type CollectionTypes = {
  conversations: Conversation;
  messages: Message;
  //TODO: Añade más mapeos aquí
};

type ParsedPath<K extends keyof CollectionTypes> = {
  collection: K;
  documentId?: string;
};

export class CollectionSubscriber<K extends keyof CollectionTypes> {
  private static serviceRegistry: {
    [P in keyof CollectionTypes]?: BaseService<CollectionTypes[P]>;
  } = {
    conversations: conversationsService,
    messages: messagesService,
  };

  private pusher: Pusher;
  private channel: Channel;
  private listeners: ((
    data: K extends string ? CollectionTypes[K][] : CollectionTypes[K],
  ) => void)[] = [];
  private collection: K;
  private documentId?: string;
  private query?: Record<string, string>;
  private channelName: string;
  constructor(path: `${K}` | `${K}/${string}`, query?: Record<string, string>) {
    const {collection, documentId} = this.parsePath(path);

    this.pusher = pusherClient;
    this.collection = collection;
    this.documentId = documentId;
    this.query = query;

    this.channelName = documentId
      ? `private-${collection}-${documentId}`
      : `private-${collection}${query ? `-${queryString.stringify(query)}` : ''}`;

    this.channel = this.pusher.subscribe(this.channelName);
    this.bindEvents();
  }

  private parsePath(path: string): ParsedPath<K> {
    const [collection, documentId] = path.split('/');
    return {
      collection: collection as K,
      documentId,
    };
  }

  private async fetchData(): Promise<
    K extends string ? CollectionTypes[K][] : CollectionTypes[K]
  > {
    try {
      const service = CollectionSubscriber.serviceRegistry[this.collection];

      if (!service) {
        // Fallback al comportamiento genérico
        let endpoint = this.documentId
          ? `/${this.collection}/${this.documentId}`
          : `/${this.collection}`;
        if (this.query) {
          endpoint = `/${endpoint}?${queryString.stringify(this.query, {skipNull: true, skipEmptyString: true, arrayFormat: 'comma'})}`;
        } else {
          endpoint = `/${endpoint}`;
        }
        const response = await apiClient.get(endpoint);
        return response.data.data as any;
      }

      // Ahora TypeScript sabe que service está definido
      return this.documentId
        ? ((await service.getById(this.documentId)) as any)
        : ((await service.getAll(this.query)) as any);
    } catch (error: any) {
      // Handle timeout and network errors gracefully
      if (error?.code === 'ECONNABORTED' || error?.message?.includes('timeout')) {
        console.warn(`Request timeout while fetching ${this.collection}. The request may still be processing.`);
      } else {
        console.error(`Error fetching ${this.collection}:`, error?.message || error);
      }
      return (
        this.documentId
          ? ({} as CollectionTypes[K])
          : ([] as CollectionTypes[K][])
      ) as any;
    }
  }

  private bindEvents(): void {
    const eventName = this.documentId
      ? `fetch-${this.collection}-${this.documentId}`
      : `fetch-${this.collection}`;

    this.channel.bind(eventName, async () => {
      try {
        const data = await this.fetchData();
        this.notifyListeners(data);
      } catch (error) {
        console.error(`Error actualizando ${this.collection}:`, error);
      }
    });
  }

  private notifyListeners(
    data: K extends string ? CollectionTypes[K][] : CollectionTypes[K],
  ): void {
    this.listeners.forEach(listener => listener(data));
  }

  public async onSnapshot(
    callback: (
      data: K extends string ? CollectionTypes[K][] : CollectionTypes[K],
    ) => void,
  ): Promise<() => void> {
    this.listeners.push(callback);

    try {
      const initialData = await this.fetchData();
      callback(initialData);
    } catch (error) {
      // Error already handled in fetchData, just call callback with empty data
      const emptyData = (
        this.documentId
          ? ({} as CollectionTypes[K])
          : ([] as CollectionTypes[K][])
      ) as any;
      callback(emptyData);
    }

    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback);
    };
  }

  public disconnect(): void {
    this.channel.unbind_all();

    this.pusher.unsubscribe(this.channelName);
    this.listeners = [];
  }
}
