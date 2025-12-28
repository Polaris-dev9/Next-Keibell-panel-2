import React from 'react';

import {Skeleton} from '@/components/primitives/skeleton';

function ChatListItemLoading({isLast}: {isLast: boolean}) {
  return (
    <div>
      <div className="flex  gap-4 px-4 py-3 w-full max-w-full">
        <div className="relative inline-block ">
          <Skeleton className="w-12 h-12 rounded-full " />
        </div>

        <div className="w-full max-w-full overflow-x-hidden">
          <div className="flex  w-full justify-between mb-2">
            <Skeleton className="w-20 h-4" />
            <Skeleton className="w-10 h-4" />
          </div>
          <div className="flex max-w-full  w-full">
            <Skeleton className="w-48 h-4" />
          </div>
        </div>
      </div>
      {!isLast && <div className="border-b border-gray-300" />}
    </div>
  );
}

export default ChatListItemLoading;
