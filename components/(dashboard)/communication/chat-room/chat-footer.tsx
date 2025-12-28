'use client';

import React, {useState} from 'react';

import {Send} from 'lucide-react';
import {useQueryState} from 'nuqs';

import {Input} from '@/components/primitives/input';
import {
  CommunicationChannelType,
  communicationChannels,
} from '@/constants/channels';
import {Conversation} from '@/lib/client-only/api/services/conversations/conversations.type';
import {sendMessage} from '@/lib/server-only/chat/server-actions';

import ChannelSelector from './channel-selector';

const ChatFooter = ({
  chatId,
  conversation,
  onSendMessage,
  selectedChannel,
  onSelectChannel,
}: {
  chatId: string;
  conversation: Conversation;
  onSendMessage?: ({
    message,
    channel,
  }: {
    message: string;
    channel: CommunicationChannelType;
  }) => void;
  selectedChannel: CommunicationChannelType;
  onSelectChannel: (channel: CommunicationChannelType) => void;
}) => {
  const [subject, setSubject] = useState('Keilbell te envió un nuevo mensaje');

  const [message, setMessage] = useState('');
  const currentChannelName = communicationChannels.find(
    channel => channel.id === selectedChannel,
  )?.name;

  const _sendMessage = async () => {
    onSendMessage?.({message, channel: selectedChannel});
    setMessage('');
    await sendMessage(chatId, {
      text: message,
      channel: selectedChannel,
      emailParams:
        selectedChannel === 'email'
          ? {
              subject,
              text: message,
              to: {
                name: conversation?.userName,
                address: conversation?.userEmail,
              },
            }
          : undefined,
      phone:
        selectedChannel === 'whatsapp' || selectedChannel === 'sms'
          ? conversation?.userPhone
          : undefined,
    });
  };
  const getAvailableChannels = () => {
    const hasPhone = conversation.userPhone;
    const hasEmail = conversation.userEmail;
    const phoneChannels = hasPhone
      ? [CommunicationChannelType.WhatsApp, CommunicationChannelType.SMS]
      : [];
    const emailChannels = hasEmail ? [CommunicationChannelType.Email] : [];
    return Array.from(
      new Set([...phoneChannels, ...emailChannels, ...conversation.channels]),
    );
  };
  const channels = getAvailableChannels();

  return (
    <div className=" w-full bg-white  py-2">
      <div className="flex w-full flex-col">
        <div className="flex items-center gap-2 border-b border-gray-300 pb-2 px-4 w-full">
          <div className="text-gray-500 font-thin text-footnote">
            Mensaje vía:
          </div>
          <div className="text-purple-500 font-thin ttext-footnote">
            {currentChannelName}
          </div>
          {selectedChannel == 'email' && (
            <div className="text-gray-500 text-footnote border-l border-gray-300 pl-2">
              Para: {conversation?.userEmail}
            </div>
          )}
        </div>
        <div className="transition-[height] duration-300 ease-in-out">
          {selectedChannel == 'email' && (
            <div className="flex items-center gap-2 border-b border-gray-300 p px-4 w-full">
              <div className="text-gray-500  text-footnote">Asunto:</div>
              <div className="text-primary w-full text-footnote">
                <Input
                  className="border-none"
                  value={subject}
                  onChange={e => setSubject(e.target.value)}
                />
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 px-2">
        <div>
          <ChannelSelector
            value={selectedChannel}
            onSelect={onSelectChannel}
            availableChannels={channels as CommunicationChannelType[]}
          />
        </div>
        <textarea
          className="w-full h-full"
          value={message}
          onChange={e => setMessage(e.target.value)}
          onKeyDown={async e => {
            if (!message) return;
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              setMessage('');
              await _sendMessage();
            }
          }}
        />
        <button
          disabled={!message}
          onClick={_sendMessage}
          className=" text-primary p-2 rounded-md"
        >
          <Send color={!message ? 'gray' : 'black'} />
        </button>
      </div>
    </div>
  );
};

export default ChatFooter;
