import React, {useEffect, useRef} from 'react';

import {useSearchParams} from 'next/navigation';

import moment from 'moment';

import {CommunicationChannelType} from '@/constants/channels';
import useConversation from '@/lib/client-only/api/hooks/useConversation';
import {
  Message,
  Role,
} from '@/lib/client-only/api/services/messages/messages.type';
import {useIsMounted} from '@/lib/client-only/hooks/use-is-mounted';
import {CollectionSubscriber} from '@/lib/client-only/pusher/collection-subscriber.service';

import ChatBubble from './chat-bubble';
import ChatFooter from './chat-footer';
import ChatHeader from './chat-header';
import ChatLoading from './chat-loading';

function ChatMessages() {
  const isMounted = useIsMounted();
  const params = useSearchParams();
  const chatId = params.get('cid');

  const [loading, setLoading] = React.useState(true);
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [selectedChannel, setSelectedChannel] = React.useState(
    CommunicationChannelType.KeibellApp,
  );
  const chatRef = useRef<HTMLDivElement>(null);

  const {data: conversation, isFetching} = useConversation({
    id: chatId as string,
    enabled: chatId !== null,
  });

  useEffect(() => {
    if (isMounted && chatId) {
      const messageSubscriber = new CollectionSubscriber(`messages`, {
        conversation: chatId,
      });

      messageSubscriber.onSnapshot(messages => {
        const filteredMessages = messages.filter(
          message => message.channel === selectedChannel,
        );
        setMessages(messages);
        setLoading(false);
      });
      return () => {
        messageSubscriber.disconnect();
      };
    }
  }, [isMounted, chatId]);

  useEffect(() => {
    setLoading(true);
  }, [chatId]);

  useEffect(() => {
    setTimeout(() => {
      if (chatRef.current) {
        chatRef.current.scrollTo({top: 999999999});
      }
    }, 1);
  }, [chatId, messages, chatRef, selectedChannel]);

  useEffect(() => {
    if (conversation) {
      setSelectedChannel(
        conversation.channel as unknown as CommunicationChannelType,
      );
    }
  }, [conversation]);
  if (loading || !conversation) return <ChatLoading />;

  return (
    <>
      <ChatHeader data={conversation} />
      <div
        ref={chatRef}
        className="p-4 list-none mb-0 h-full max-h-full  overflow-y-scroll overflow-x-hidden "
      >
        <ul>
          {messages
            .filter(message => message.channel === selectedChannel)
            .map((message, index) => {
              const isCustomer = message.role === Role.Customer;
              return (
                <ChatBubble
                  key={message.id}
                  align={isCustomer ? 'left' : 'right'}
                  message={message.message}
                  avatar={message.avatar}
                  createdAt={message.createdAt}
                  channel={message.channel}
                  subject={message?.subject || undefined}
                  status={message?.emailStatus || undefined}
                />
              );
            })}
        </ul>
      </div>
      <ChatFooter
        chatId={chatId as string}
        conversation={conversation}
        selectedChannel={selectedChannel}
        onSelectChannel={setSelectedChannel}
        onSendMessage={msg => {
          setMessages([
            ...messages,
            {
              id: `temp-${messages.length + 1}`,
              role: Role.Agent,
              createdAt: moment().format('HH:mm'),
              avatar: messages.find(el => el.role !== Role.Customer)
                ?.avatar as string,
              sending: true,
              conversationId: chatId as string,
              owner: undefined,
              ...msg,
            },
          ]);
        }}
      />
    </>
  );
}

export default ChatMessages;
