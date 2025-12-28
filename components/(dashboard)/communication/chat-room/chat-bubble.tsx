import React from 'react';

import Image from 'next/image';

import {Check, CheckCheck} from 'lucide-react';

import Spinner from '@/components/primitives/spinner';
import {communicationChannels} from '@/constants/channels';

const statusColorMap: Record<string, string> = {
  accepted: 'text-blue-500',
  rejected: 'text-error-100',
};
const statusTextMap: Record<string, string> = {
  accepted: 'Enviado correctamente',
  rejected: 'Rechazado',
};
function ChatBubble({
  align,
  message,
  subject,
  avatar,
  channel,
  createdAt,
  status,
  sending,
}: {
  align: 'left' | 'right';
  message: string;
  subject?: string;
  avatar: string;
  channel?: string;
  createdAt: string;
  status?: string;
  sending?: boolean;
}) {
  return (
    <li className={`mb-2 ${align === 'left' ? '' : 'text-end'} `}>
      <div className="inline-block">
        <div
          className={`flex items-center gap-2 ${align === 'left' ? '' : 'flex-row-reverse'}`}
        >
          <div className="relative inline-block">
            <Image
              src={avatar}
              alt="Imagen del mensaje"
              width={32}
              height={32}
              className="rounded-full"
            />
            <div className="relative left-1/2 transform -translate-x-1/2 -translate-y-2  flex items-center justify-center bg-white p-2 rounded-full">
              <Image
                src={communicationChannels?.find(el => el.id == channel)?.image}
                alt="Imagen del mensaje"
                width={16}
                height={16}
              />
            </div>
          </div>
          <div
            className={`${align === 'left' ? 'bg-info-100' : 'bg-white'} shadow px-3 py-2 rounded`}
          >
            {channel == 'email' && subject && (
              <p className="text-footnote text-left text-primary-dark font-medium text-sm mb-2">
                {subject}
              </p>
            )}
            <p className={`text-slate-600 text-footnote `}>{message}</p>
            <div className="text-xs text-gray-700 text-end pt-1 flex items-center justify-end">
              {createdAt}
              {!status && !sending && (
                <div className="self-end">
                  <Check size={14} className="ml-2" />
                </div>
              )}
              {status && (
                <span
                  className={`text-footnote ml-2 ${statusColorMap[status]}`}
                >
                  {statusTextMap[status]}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export default ChatBubble;
