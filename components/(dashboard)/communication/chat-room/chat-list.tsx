'use client';

import React, {useEffect} from 'react';

import {usePathname, useRouter, useSearchParams} from 'next/navigation';

import queryString from 'query-string';

import {Conversation} from '@/lib/client-only/api/services/conversations/conversations.type';
import {useIsMounted} from '@/lib/client-only/hooks/use-is-mounted';
import {CollectionSubscriber} from '@/lib/client-only/pusher/collection-subscriber.service';

import ChatListItem from './chat-list-item';
import ChatListItemLoading from './chat-list-item-loading';

function ChatList() {
  const isMounted = useIsMounted();
  const pathname = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const chatId = params.get('cid');
  const [conversations, setConversations] = React.useState<Conversation[]>([]);
  const [loading, setLoading] = React.useState(true);

  const openChat = (cid: string) => {
    if (cid === chatId) return;
    router.push(
      `${pathname}?${queryString.stringify(
        {cid},
        {
          skipEmptyString: true,
          skipNull: true,
        },
      )}`,
    );
  };

  useEffect(() => {
    if (isMounted) {
      const conversationSubscriber = new CollectionSubscriber('conversations');
      conversationSubscriber.onSnapshot(conversations => {
        setConversations(conversations);
        if (loading) {
          setLoading(false);
        }
      });
      return () => {
        conversationSubscriber.disconnect();
      };
    }
  }, [isMounted]);

  return (
    <div className="w-full max-w-full max-h-full h-full overflow-y-scroll no-scrollbar overflow-x-hidden">
      <>
        {loading ? (
          <>
            {Array.from({length: 10}).map((_, index) => (
              <ChatListItemLoading key={index} isLast={index === 9} />
            ))}
          </>
        ) : (
          conversations.map((conversation, index) => {
            return (
              <ChatListItem
                key={conversation.id}
                {...conversation}
                isLast={index === conversations.length - 1}
                onClick={() => openChat(conversation.id)}
              />
            );
          })
        )}
      </>
    </div>
  );
}

export default ChatList;
