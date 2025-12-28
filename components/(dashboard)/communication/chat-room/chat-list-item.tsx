import React from 'react';

import Image from 'next/image';

import HeadphonesPlus from '@/assets/svg/headphones-plus';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/primitives/avatar';
import {communicationChannels} from '@/constants/channels';

interface ChatListItemProps {
  avatarUrl: string;
  userName: string;
  lastMessage: string;
  updatedAt: string;
  isLast: boolean;
  onClick: () => void;
  channel: string;
  unreadMessages: number;
}

function ChatListItem({
  avatarUrl,
  userName,
  lastMessage,
  updatedAt,
  isLast,
  onClick,
  channel,
  unreadMessages,
}: ChatListItemProps) {
  return (
    <div className="cursor-pointer hover:bg-gray-50" onClick={onClick}>
      <div className="flex  gap-4 px-4 py-3 w-full max-w-full">
        <div className="relative inline-block ">
          <Avatar>
            <AvatarImage src={avatarUrl} alt={userName} />
            <AvatarFallback>{userName[0]}</AvatarFallback>
          </Avatar>
          <div className="relative left-1/2 transform -translate-x-1/2 -translate-y-2 h-8 w-8 bg-white rounded-full flex items-center justify-center border border-primary-dark ">
            <HeadphonesPlus />
          </div>
        </div>

        <div className="w-full max-w-full overflow-x-hidden">
          <div className="flex  w-full justify-between">
            <div className="font-bold text-md">{userName}</div>
            <div
              className={`${unreadMessages > 0 ? 'text-secondary-purple' : 'text-gray-500'} text-xs ml-2`}
            >
              {updatedAt}
            </div>
          </div>
          <div className="flex max-w-full  w-full items-center justify-between">
            <div className="text-sm text-gray-700 max-w-[95%] truncate">
              {unreadMessages > 3
                ? `${unreadMessages} mensajes nuevos`
                : lastMessage}
            </div>
            {unreadMessages > 0 && (
              <div className="w-2 h-2 bg-secondary-purple rounded-full" />
            )}
          </div>
          <div className="flex  w-full justify-between mt-2">
            <div className="gap-1 flex items-center">
              <div className="w-2 h-2 bg-gray-500 rounded-full" />
              <div className="text-xs text-gray-500 font-bold">
                Sin petición
              </div>
            </div>
            <div>
              {channel && (
                <Image
                  src={
                    communicationChannels.find(ch => ch.id === channel)?.image
                  }
                  width={20}
                  height={20}
                  alt="conv-type"
                />
              )}
            </div>
          </div>
        </div>
      </div>
      {!isLast && <div className="border-b border-gray-300" />}
    </div>
  );
}

export default ChatListItem;
