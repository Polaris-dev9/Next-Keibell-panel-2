import React from 'react';

import HeadphoneMinus from '@/assets/svg/headphones-minus';
import MoreVertical from '@/assets/svg/more-vertical';
import Phone from '@/assets/svg/phone';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/primitives/avatar';
import {useVoiceStore} from '@/lib/client-only/stores/voice';

function ChatHeader({data}: {data: any}) {
  const {setIsPadOpen, callToNumber} = useVoiceStore();
  const _call = async () => {
    if (!data?.userPhone) return;
    const _call = await callToNumber(data?.userPhone);
    if (!_call) return;
    setIsPadOpen(true);
  };
  const getFirstLetter = (name: string) => {
    const words = name.split(' ').slice(0, 2);
    return words.map(word => word[0]).join('');
  };
  const isPhoneDisabled = !data?.userPhone;
  return (
    <div className="px-4 py-2 bg-white flex items-center justify-between">
      <div className="flex gap-2 items-center">
        <Avatar className="h-12 w-12">
          <AvatarImage alt={''} src={data?.avatarUrl} />
          <AvatarFallback>{getFirstLetter(data?.userName)}</AvatarFallback>
        </Avatar>
        <div>
          <div className="font-bold text-lg">{data?.userName}</div>
          <div className="text-gray-700 text-sm">{data?.userPhone}</div>
        </div>
      </div>
      <div className="flex gap-2">
        <div
          className={`p-2 ${isPhoneDisabled ? '' : 'cursor-pointer hover:bg-gray-100 hover:rounded-sm`'}`}
        >
          <Phone
            onClick={_call}
            className={`w-5 h-5 ${isPhoneDisabled ? 'text-gray-400' : 'text-primary-dark'}`}
          />
        </div>
        <div className="p-2 cursor-pointer hover:bg-gray-100 hover:rounded-sm">
          <HeadphoneMinus className="w-5 h-5 text-primary-dark" />
        </div>
        <div className="p-2 cursor-pointer hover:bg-gray-100 hover:rounded-sm">
          <MoreVertical className="w-5 h-5 text-primary-dark" />
        </div>
      </div>
    </div>
  );
}

export default ChatHeader;
