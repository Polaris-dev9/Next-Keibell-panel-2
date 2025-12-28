'use client';

import React from 'react';

import {useSearchParams} from 'next/navigation';

import ChatMessages from './chat-messages';
import EmptyChat from './empty-chat';

function ChatContainer() {
  const params = useSearchParams();
  const chatId = params.get('cid');

  return chatId ? (
    <div className="rounded-md shadow-lg h-full col-span-8 xl:col-span-9 grid grid-rows-[auto,1fr,auto] overflow-hidden">
      <ChatMessages />
    </div>
  ) : (
    <EmptyChat />
  );
}

export default ChatContainer;
