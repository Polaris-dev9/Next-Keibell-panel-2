import React from 'react';

import Filter2 from '@/assets/svg/filter-2';
import Grid from '@/assets/svg/grid';
import Headphones from '@/assets/svg/headphones';
import Inbox from '@/assets/svg/inbox';
import MoreHorizontal from '@/assets/svg/more-horizontal';
import PhoneCall from '@/assets/svg/phone-call';
import Plus from '@/assets/svg/plus';
import ReservationIcon from '@/assets/svg/reservation-icon';
import Search from '@/assets/svg/search';
import UserIcon from '@/assets/svg/user';

import ChatList from './chat-list';
import PhoneButton from './phone-button';

function ChatSidebar() {
  return (
    <div className="bg-white h-full max-h-full rounded-t-lg col-span-4 xl:col-span-3 pt-4 flex flex-col justify-between overflow-hidden">
      <div className="h-full max-h-full overflow-hidden grid grid-rows-[auto,1fr,auto] w-full max-w-full">
        <div className="w-full h-full max-w-full  ">
          <div className="h4 mx-4">Conversaciones</div>
          <div className="mt-4 mx-4 flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-black text-white justify-center items-center p-2 rounded-full cursor-pointer">
                <Plus className="w-6 h-6" />
              </div>
              <div className="p-2 cursor-pointer hover:bg-gray-100 hover:rounded-sm mx-2">
                <PhoneButton />
              </div>
            </div>
            <div className="flex">
              <div className="p-2">
                <Search className="w-6 h-6" />
              </div>
              <div className="p-2">
                <MoreHorizontal className="w-6 h-6" />
              </div>
            </div>
          </div>
          <div className="px-4 mt-6 flex items-center justify-between pb-2 border-b border-gray-300">
            <div className="flex items-center gap-1">
              <Grid className="w-4 h-4" />
              <div className="h5">Todas</div>
            </div>
            <div className="flex gap-2">
              <div className="p-1">
                <Inbox className="w-4 h-4" />
              </div>
              <div className="p-1">
                <Filter2 className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-full h-full max-h-full overflow-hidden">
          <ChatList />
        </div>
        <div className="bg-white w-full shadow-[rgba(0,0,0,0.04)_0px_-4px_12px_0px] rounded-t-2xl">
          <div className="p-2 flex items-center justify-center w-full gap-4 text-primary-dark">
            <div className="p-2 cursor-pointer hover:bg-gray-100 hover:rounded-sm">
              <UserIcon className="w-6 h-6" />
            </div>
            <div className="p-2 cursor-pointer hover:bg-gray-100 hover:rounded-sm">
              <ReservationIcon className="w-6 h-6" />
            </div>
            <div className="p-2 cursor-pointer hover:bg-gray-100 hover:rounded-sm">
              <Headphones className="w-6 h-6" />
            </div>
            <div className="p-2 cursor-pointer hover:bg-gray-100 hover:rounded-sm">
              <PhoneCall className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatSidebar;
